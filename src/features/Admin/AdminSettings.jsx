import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { COLLECTIONS, upsertDoc } from '../../services/firebase/firestoreService';
import { Sliders, Image, Type, Terminal, Code2, Cpu, Sparkles, Laptop, CheckCircle2, AlertCircle } from 'lucide-react';

const ICONS = [
  { id: 'Terminal', label: 'Terminal', Icon: Terminal },
  { id: 'Code2', label: 'Code', Icon: Code2 },
  { id: 'Cpu', label: 'CPU', Icon: Cpu },
  { id: 'Sparkles', label: 'Sparkles', Icon: Sparkles },
  { id: 'Laptop', label: 'Laptop', Icon: Laptop },
];

export default function AdminSettings() {
  const { settings, refreshSiteData } = usePortfolio();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ text: '', type: '' });
    try {
      await upsertDoc(COLLECTIONS.SETTINGS, 'main', form);
      await refreshSiteData();
      setMsg({ text: 'Settings saved successfully.', type: 'success' });
    } catch (err) {
      setMsg({ text: 'Error: ' + err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Website Settings</h1>
          <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Configure logo display, site titles, SEO, and footer information.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="admin-btn admin-btn-primary"
          disabled={saving}
          style={{ minWidth: '120px' }}
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {msg.text && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            marginBottom: '1.25rem',
            fontSize: '0.9rem',
            background: msg.type === 'error' ? 'rgba(220, 38, 38, 0.1)' : 'rgba(22, 163, 74, 0.1)',
            color: msg.type === 'error' ? '#dc2626' : '#16a34a',
            border: `1px solid ${msg.type === 'error' ? 'rgba(220, 38, 38, 0.2)' : 'rgba(22, 163, 74, 0.2)'}`,
          }}
        >
          {msg.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{msg.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Dynamic Logo Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <Image size={18} />
            <span>Navbar Logo Settings</span>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="admin-label">Logo Display Type</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
              {[
                { type: 'text', label: 'Text Only', icon: Type },
                { type: 'image', label: 'Image URL', icon: Image },
                { type: 'icon', label: 'Icon + Text', icon: Terminal },
              ].map((opt) => {
                const IconComp = opt.icon;
                const active = (form.logoType || 'text') === opt.type;
                return (
                  <button
                    key={opt.type}
                    type="button"
                    onClick={() => setForm({ ...form, logoType: opt.type })}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.65rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: `1px solid ${active ? 'var(--accent)' : 'var(--admin-border)'}`,
                      background: active ? 'var(--admin-active-bg)' : 'var(--admin-surface)',
                      color: active ? 'var(--admin-text)' : 'var(--admin-text-muted)',
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    <IconComp size={16} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text fields for Logo */}
          {((form.logoType || 'text') === 'text' || form.logoType === 'icon') && (
            <div style={{ marginBottom: '1rem' }}>
              <label className="admin-label">Logo Text</label>
              <input
                className="admin-input"
                value={form.logoText || ''}
                onChange={(e) => setForm({ ...form, logoText: e.target.value })}
                placeholder="e.g. DevFolio or AM."
              />
            </div>
          )}

          {/* Icon Picker */}
          {form.logoType === 'icon' && (
            <div style={{ marginBottom: '1rem' }}>
              <label className="admin-label">Choose Icon</label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {ICONS.map(({ id, label, Icon }) => {
                  const selected = (form.logoIcon || 'Terminal') === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setForm({ ...form, logoIcon: id })}
                      className="admin-btn"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        borderColor: selected ? 'var(--accent)' : undefined,
                        background: selected ? 'var(--admin-active-bg)' : undefined,
                      }}
                    >
                      <Icon size={16} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Image URL & Preview */}
          {form.logoType === 'image' && (
            <div style={{ marginBottom: '1rem' }}>
              <label className="admin-label">Logo Image URL</label>
              <input
                className="admin-input"
                value={form.logoImageUrl || ''}
                onChange={(e) => setForm({ ...form, logoImageUrl: e.target.value })}
                placeholder="https://example.com/logo.png"
              />
              {form.logoImageUrl && (
                <div style={{ marginTop: '0.75rem', padding: '0.5rem', background: 'var(--admin-bg)', borderRadius: '6px', display: 'inline-block' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Preview:</span>
                  <img src={form.logoImageUrl} alt="Logo Preview" style={{ maxHeight: '36px', maxWidth: '140px', objectFit: 'contain' }} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* General Site Information Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <Sliders size={18} />
            <span>Site Meta & Footer</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label className="admin-label">Browser / Tab Title</label>
              <input
                className="admin-input"
                value={form.siteTitle || ''}
                onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
                placeholder="DevFolio — Portfolio"
              />
            </div>
            <div>
              <label className="admin-label">Footer Copyright (English)</label>
              <input
                className="admin-input"
                value={form.footerText || ''}
                onChange={(e) => setForm({ ...form, footerText: e.target.value })}
                placeholder="Crafted with care..."
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label className="admin-label">ফুটার টেক্সট / কপিরাইট (বাংলা)</label>
            <input
              className="admin-input"
              value={form.footerText_bn || ''}
              onChange={(e) => setForm({ ...form, footerText_bn: e.target.value })}
              placeholder="যেমন: যত্নসহকারে নির্মিত। স্বত্ব সংরক্ষিত..."
            />
          </div>

          <div>
            <label className="admin-label">SEO Meta Description</label>
            <textarea
              rows={3}
              className="admin-textarea"
              value={form.seoDescription || ''}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
              placeholder="Summary shown in Google search results and link previews..."
            />
          </div>
        </div>

        {/* Bottom Save */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="admin-btn admin-btn-primary" disabled={saving} style={{ minWidth: '140px', padding: '0.7rem 1.5rem' }}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
