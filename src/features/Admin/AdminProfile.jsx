import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { COLLECTIONS, upsertDoc } from '../../services/firebase/firestoreService';

export default function AdminProfile() {
  const { profile, refreshSiteData } = usePortfolio();
  const [form, setForm] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await upsertDoc(COLLECTIONS.PROFILE, 'main', form);
      await refreshSiteData();
      setMsg('Profile updated.');
    } catch (err) {
      setMsg('Error: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Profile Management</h1>
      <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '720px' }}>
        <div>
          <label>Full Name</label>
          <input className="admin-input" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label>Professional Title</label>
          <input className="admin-input" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div>
          <label>Short Intro (Hero)</label>
          <textarea rows={2} className="admin-textarea" value={form.shortIntro || ''} onChange={(e) => setForm({ ...form, shortIntro: e.target.value })} />
        </div>
        <div>
          <label>Biography (About Page)</label>
          <textarea rows={4} className="admin-textarea" value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </div>
        <div>
          <label>Profile Image URL</label>
          <input className="admin-input" value={form.profileImageUrl || ''} onChange={(e) => setForm({ ...form, profileImageUrl: e.target.value })} />
        </div>
        <div>
          <label>Resume PDF (Upload &lt; 700 KB or paste URL)</label>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (file.size > 700 * 1024) {
                  alert('PDF must be under 700 KB for direct upload. For larger files, paste a Google Drive or GitHub URL below.');
                  return;
                }
                const reader = new FileReader();
                reader.onload = () => setForm((prev) => ({ ...prev, resumeUrl: reader.result }));
                reader.readAsDataURL(file);
              }}
            />
            {form.resumeUrl && (
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={() => setForm((prev) => ({ ...prev, resumeUrl: '' }))}
              >
                Remove
              </button>
            )}
          </div>
          <input
            className="admin-input"
            placeholder="https://... or uploaded PDF data"
            value={form.resumeUrl?.startsWith('data:') ? 'Uploaded PDF ready (click Save Profile)' : form.resumeUrl || ''}
            onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label>Email</label>
            <input className="admin-input" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label>Location</label>
            <input className="admin-input" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
        </div>
        <div>
          <label>Availability Text</label>
          <input className="admin-input" value={form.availability || ''} onChange={(e) => setForm({ ...form, availability: e.target.value })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div>
            <label>GitHub URL</label>
            <input
              className="admin-input"
              placeholder="https://github.com/username"
              value={form.socials?.github || ''}
              onChange={(e) => setForm({ ...form, socials: { ...form.socials, github: e.target.value } })}
            />
          </div>
          <div>
            <label>LinkedIn URL</label>
            <input
              className="admin-input"
              placeholder="https://linkedin.com/in/username"
              value={form.socials?.linkedin || ''}
              onChange={(e) => setForm({ ...form, socials: { ...form.socials, linkedin: e.target.value } })}
            />
          </div>
          <div>
            <label>Twitter / X URL</label>
            <input
              className="admin-input"
              placeholder="https://x.com/username"
              value={form.socials?.twitter || ''}
              onChange={(e) => setForm({ ...form, socials: { ...form.socials, twitter: e.target.value } })}
            />
          </div>
          <div>
            <label>Website URL</label>
            <input
              className="admin-input"
              placeholder="https://yourwebsite.com"
              value={form.socials?.website || ''}
              onChange={(e) => setForm({ ...form, socials: { ...form.socials, website: e.target.value } })}
            />
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" checked={!!form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} />
          Show availability badge
        </label>

        {msg && <div style={{ fontSize: '0.9rem', color: msg.startsWith('Error') ? '#dc2626' : '#16a34a' }}>{msg}</div>}
        <div>
          <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
