import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { COLLECTIONS, upsertDoc } from '../../services/firebase/firestoreService';

export default function AdminSettings() {
  const { settings, refreshSiteData } = usePortfolio();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await upsertDoc(COLLECTIONS.SETTINGS, 'main', form);
      await refreshSiteData();
      setMsg('Settings saved.');
    } catch (err) {
      setMsg('Error: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Website Settings</h1>
      <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '640px' }}>
        <div>
          <label>Site Title</label>
          <input className="admin-input" value={form.siteTitle || ''} onChange={(e) => setForm({ ...form, siteTitle: e.target.value })} />
        </div>
        <div>
          <label>Logo Text</label>
          <input className="admin-input" value={form.logoText || ''} onChange={(e) => setForm({ ...form, logoText: e.target.value })} />
        </div>
        <div>
          <label>Footer Text</label>
          <input className="admin-input" value={form.footerText || ''} onChange={(e) => setForm({ ...form, footerText: e.target.value })} />
        </div>
        <div>
          <label>SEO Description</label>
          <textarea rows={2} className="admin-textarea" value={form.seoDescription || ''} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
        </div>
        {msg && <div style={{ fontSize: '0.9rem', color: msg.startsWith('Error') ? '#dc2626' : '#16a34a' }}>{msg}</div>}
        <div>
          <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
