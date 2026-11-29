import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';
import { formatDate } from '../../utils/formatters';

export default function AdminDashboard() {
  const { data: projects } = useCollection(COLLECTIONS.PROJECTS);
  const { data: skills } = useCollection(COLLECTIONS.SKILLS);
  const { data: blogs } = useCollection(COLLECTIONS.BLOGS);
  const { data: messages } = useCollection(COLLECTIONS.MESSAGES);

  const publishedProjects = projects.filter((p) => p.published).length;
  const publishedBlogs = blogs.filter((b) => b.published).length;
  const unreadMessages = messages.filter((m) => !m.read).length;

  const stats = [
    { label: 'Total Projects', value: projects.length, sub: `${publishedProjects} published` },
    { label: 'Total Skills', value: skills.length, sub: 'Active stack' },
    { label: 'Blog Articles', value: blogs.length, sub: `${publishedBlogs} published` },
    { label: 'Messages', value: messages.length, sub: `${unreadMessages} unread` },
  ];

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Dashboard Overview</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {stats.map((st) => (
          <div key={st.label} className="admin-card" style={{ marginBottom: 0 }}>
            <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>{st.label}</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, margin: '0.25rem 0' }}>{st.value}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{st.sub}</div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Messages</h2>
        {messages.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No messages yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>From</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {messages.slice(0, 5).map((m) => (
                <tr key={m.id}>
                  <td>{m.name}</td>
                  <td>{m.subject}</td>
                  <td>{formatDate(m.createdAt)}</td>
                  <td>{m.read ? 'Read' : <strong>Unread</strong>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
