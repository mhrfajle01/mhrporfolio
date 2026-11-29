import { Star } from 'lucide-react';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Testimonials() {
  const { data: testimonials, loading } = useCollection(COLLECTIONS.TESTIMONIALS, { publishedOnly: true });

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Endorsements</span>
        <h1 className="display-title">Testimonials</h1>
      </div>

      {loading ? (
        <p className="lead">Loading testimonials...</p>
      ) : testimonials.length === 0 ? (
        <p className="lead">No testimonials published yet.</p>
      ) : (
        <div className="grid-2">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--accent)' }}>
                {Array.from({ length: Number(t.rating) || 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p style={{ fontSize: '1.05rem', fontStyle: 'italic' }}>"{t.feedback}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: 'auto' }}>
                {t.imageUrl && (
                  <img src={t.imageUrl} alt={t.clientName} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                )}
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.clientName}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.designation}</div>
                </div>
              </div>
            </blockquote>
          ))}
        </div>
      )}
    </section>
  );
}
