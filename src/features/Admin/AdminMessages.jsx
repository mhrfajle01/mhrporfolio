import { Trash2, CheckCircle } from 'lucide-react';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS, updateDocById, deleteDocById } from '../../services/firebase/firestoreService';
import { formatDate } from '../../utils/formatters';

export default function AdminMessages() {
  const { data: messages, loading, refetch } = useCollection(COLLECTIONS.MESSAGES);

  const toggleRead = async (m) => {
    await updateDocById(COLLECTIONS.MESSAGES, m.id, { read: !m.read });
    refetch();
  };

  const handleDelete = async (id) => {
    await deleteDocById(COLLECTIONS.MESSAGES, id);
    refetch();
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Contact Messages</h1>
      <div className="admin-card">
        {loading ? (
          <p>Loading...</p>
        ) : messages.length === 0 ? (
          <p style={{ color: '#64748b' }}>No messages received yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((m) => (
              <div key={m.id} style={{ border: '1px solid #e2e8f0', borderRadius: '6px', padding: '1rem', background: m.read ? '#fff' : '#f8fafc' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div>
                    <strong>{m.subject}</strong> — {m.name} ({m.email})
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{formatDate(m.createdAt)}</span>
                    <button className="admin-btn" onClick={() => toggleRead(m)}>
                      <CheckCircle size={14} /> {m.read ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button className="admin-btn admin-btn-danger" onClick={() => handleDelete(m.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#334155', whiteSpace: 'pre-line' }}>{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
