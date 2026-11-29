import { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { COLLECTIONS, createDoc } from '../../services/firebase/firestoreService';

export default function Contact() {
  const { profile } = usePortfolio();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      await createDoc(COLLECTIONS.MESSAGES, {
        ...form,
        read: false,
      });
      setStatus({ type: 'success', text: 'Message sent! Thank you for reaching out.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Contact</span>
        <h1 className="display-title">Get in Touch</h1>
        <p className="lead">Have a project in mind or want to discuss an opportunity? Send a note below.</p>
      </div>

      <div className="grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', marginBottom: '0.4rem' }}>Name *</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', marginBottom: '0.4rem' }}>Email *</label>
            <input
              type="email"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', marginBottom: '0.4rem' }}>Subject *</label>
            <input
              className="input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', marginBottom: '0.4rem' }}>Message *</label>
            <textarea
              rows={5}
              className="textarea"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>

          {status.text && (
            <div style={{ fontSize: '0.9rem', color: status.type === 'error' ? '#f87171' : '#4ade80' }}>
              {status.text}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Send size={16} /> {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>Direct Contact</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
              <Mail size={16} /> <span>{profile.email}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
              <MapPin size={16} /> <span>{profile.location}</span>
            </div>
            <div className="hero-socials" style={{ marginTop: '0.5rem' }}>
              {profile.socials?.github && <a href={profile.socials.github} target="_blank" rel="noreferrer"><Github size={20} /></a>}
              {profile.socials?.linkedin && <a href={profile.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /></a>}
              {profile.socials?.twitter && <a href={profile.socials.twitter} target="_blank" rel="noreferrer"><Twitter size={20} /></a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
