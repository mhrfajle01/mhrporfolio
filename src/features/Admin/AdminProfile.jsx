import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { COLLECTIONS, upsertDoc } from '../../services/firebase/firestoreService';
import { User, FileText, Share2, Globe, Github, Linkedin, Twitter, CheckCircle2, AlertCircle, Upload, Trash2, Plus, Sparkles } from 'lucide-react';
import RichTextEditor from '../../components/RichTextEditor';

export default function AdminProfile() {
  const { profile, refreshSiteData } = usePortfolio();
  const [form, setForm] = useState(profile);
  const [activeLang, setActiveLang] = useState('en');
  const [newRole, setNewRole] = useState('');
  const [newRoleBn, setNewRoleBn] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ text: '', type: '' });
    try {
      await upsertDoc(COLLECTIONS.PROFILE, 'main', form);
      await refreshSiteData();
      setMsg({ text: 'Profile updated successfully!', type: 'success' });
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
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Profile Management</h1>
          <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Manage your personal details, bio, resume, and social links.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="admin-btn admin-btn-primary"
          disabled={saving}
          style={{ minWidth: '120px' }}
        >
          {saving ? 'Saving...' : 'Save Profile'}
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

      {/* Language Switcher Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <button
          type="button"
          onClick={() => setActiveLang('en')}
          style={{
            padding: '0.55rem 1.25rem',
            borderRadius: '6px',
            border: `1px solid ${activeLang === 'en' ? 'var(--accent)' : 'var(--admin-border)'}`,
            background: activeLang === 'en' ? 'var(--admin-active-bg)' : 'var(--admin-surface)',
            color: activeLang === 'en' ? 'var(--admin-text)' : 'var(--admin-text-muted)',
            fontWeight: activeLang === 'en' ? 600 : 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <span>English Content</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveLang('bn')}
          style={{
            padding: '0.55rem 1.25rem',
            borderRadius: '6px',
            border: `1px solid ${activeLang === 'bn' ? 'var(--accent)' : 'var(--admin-border)'}`,
            background: activeLang === 'bn' ? 'var(--admin-active-bg)' : 'var(--admin-surface)',
            color: activeLang === 'bn' ? 'var(--admin-text)' : 'var(--admin-text-muted)',
            fontWeight: activeLang === 'bn' ? 600 : 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <span>বাংলা কন্টেন্ট</span>
        </button>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Basic Identity Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <User size={18} />
            <span>Basic Identity</span>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                background: 'var(--admin-bg)',
                border: '2px solid var(--admin-border)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {form.profileImageUrl ? (
                <img
                  src={form.profileImageUrl}
                  alt={form.name || 'Avatar'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <User size={32} style={{ color: 'var(--admin-text-muted)' }} />
              )}
            </div>
            <div style={{ flex: '1 1 240px' }}>
              <label className="admin-label">Profile Image URL</label>
              <input
                className="admin-input"
                placeholder="https://example.com/avatar.jpg"
                value={form.profileImageUrl || ''}
                onChange={(e) => setForm({ ...form, profileImageUrl: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
            {activeLang === 'en' ? (
              <>
                <div>
                  <label className="admin-label">Full Name (English)</label>
                  <input
                    className="admin-input"
                    value={form.name || ''}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="admin-label">Professional Title (English)</label>
                  <input
                    className="admin-input"
                    value={form.title || ''}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Full Stack Developer"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="admin-label">সম্পূর্ণ নাম (বাংলা)</label>
                  <input
                    className="admin-input"
                    value={form.name_bn || ''}
                    onChange={(e) => setForm({ ...form, name_bn: e.target.value })}
                    placeholder="যেমন: মাহফুজুর রহমান"
                  />
                </div>
                <div>
                  <label className="admin-label">পেশাগত উপাধি (বাংলা)</label>
                  <input
                    className="admin-input"
                    value={form.title_bn || ''}
                    onChange={(e) => setForm({ ...form, title_bn: e.target.value })}
                    placeholder="যেমন: ফুল-স্ট্যাক সফটওয়্যার ইঞ্জিনিয়ার"
                  />
                </div>
              </>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label className="admin-label">Email</label>
              <input
                type="email"
                className="admin-input"
                value={form.email || ''}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@domain.com"
              />
            </div>
            <div>
              <label className="admin-label">Location</label>
              <input
                className="admin-input"
                value={form.location || ''}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. New York, USA"
              />
            </div>
          </div>
        </div>

        {/* Bio & Intro Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <FileText size={18} />
            <span>{activeLang === 'en' ? 'Bio & Typewriter Hero Roles (English)' : 'জীবনী এবং টাইপরাইটার রোল (বাংলা)'}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Typewriter Sentences */}
            <div>
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={14} /> {activeLang === 'en' ? 'Typewriter Roles (English)' : 'টাইপরাইটার রোলস (বাংলা)'}
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {activeLang === 'en' ? (
                  (form.typingRoles || []).map((role, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'var(--admin-bg)',
                        border: '1px solid var(--admin-border)',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '20px',
                        fontSize: '0.88rem',
                      }}
                    >
                      <span>{role}</span>
                      <button
                        type="button"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--admin-text-muted)', display: 'inline-flex', padding: 0 }}
                        onClick={() => {
                          const updated = form.typingRoles.filter((_, i) => i !== idx);
                          setForm({ ...form, typingRoles: updated });
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </span>
                  ))
                ) : (
                  (form.typingRoles_bn || []).map((role, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'var(--admin-bg)',
                        border: '1px solid var(--admin-border)',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '20px',
                        fontSize: '0.88rem',
                      }}
                    >
                      <span>{role}</span>
                      <button
                        type="button"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--admin-text-muted)', display: 'inline-flex', padding: 0 }}
                        onClick={() => {
                          const updated = form.typingRoles_bn.filter((_, i) => i !== idx);
                          setForm({ ...form, typingRoles_bn: updated });
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </span>
                  ))
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {activeLang === 'en' ? (
                  <>
                    <input
                      className="admin-input"
                      placeholder="e.g. Distributed Systems Engineer"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newRole.trim()) {
                            setForm({ ...form, typingRoles: [...(form.typingRoles || []), newRole.trim()] });
                            setNewRole('');
                          }
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="admin-btn"
                      onClick={() => {
                        if (newRole.trim()) {
                          setForm({ ...form, typingRoles: [...(form.typingRoles || []), newRole.trim()] });
                          setNewRole('');
                        }
                      }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <Plus size={16} /> Add
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      className="admin-input"
                      placeholder="যেমন: ফুল-স্ট্যাক সফটওয়্যার ডেভেলপার"
                      value={newRoleBn}
                      onChange={(e) => setNewRoleBn(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newRoleBn.trim()) {
                            setForm({ ...form, typingRoles_bn: [...(form.typingRoles_bn || []), newRoleBn.trim()] });
                            setNewRoleBn('');
                          }
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="admin-btn"
                      onClick={() => {
                        if (newRoleBn.trim()) {
                          setForm({ ...form, typingRoles_bn: [...(form.typingRoles_bn || []), newRoleBn.trim()] });
                          setNewRoleBn('');
                        }
                      }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <Plus size={16} /> যোগ করুন
                    </button>
                  </>
                )}
              </div>
            </div>

            {activeLang === 'en' ? (
              <>
                <div>
                  <label className="admin-label">Short Intro (Hero Section - English)</label>
                  <RichTextEditor
                    value={form.shortIntro || ''}
                    onChange={(val) => setForm({ ...form, shortIntro: val })}
                    minHeight="70px"
                    placeholder="Brief 1-2 sentence hook..."
                  />
                </div>
                <div>
                  <label className="admin-label">Full Biography (About Page - English)</label>
                  <RichTextEditor
                    value={form.bio || ''}
                    onChange={(val) => setForm({ ...form, bio: val })}
                    minHeight="120px"
                    placeholder="Detailed background and engineering story..."
                  />
                </div>
                <div>
                  <label className="admin-label">Career Focus / Objective (English)</label>
                  <RichTextEditor
                    value={form.careerGoals || ''}
                    onChange={(val) => setForm({ ...form, careerGoals: val })}
                    minHeight="80px"
                    placeholder="Focused on building resilient, scalable software..."
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="admin-label">সংক্ষিপ্ত পরিচিতি (হিরো সেকশন - বাংলা)</label>
                  <RichTextEditor
                    value={form.shortIntro_bn || ''}
                    onChange={(val) => setForm({ ...form, shortIntro_bn: val })}
                    minHeight="70px"
                    placeholder="হিরো সেকশনের জন্য ১-২ লাইনের পরিচিতি..."
                  />
                </div>
                <div>
                  <label className="admin-label">পূর্ণাঙ্গ জীবনবৃত্তান্ত (অ্যাবাউট পেজ - বাংলা)</label>
                  <RichTextEditor
                    value={form.bio_bn || ''}
                    onChange={(val) => setForm({ ...form, bio_bn: val })}
                    minHeight="120px"
                    placeholder="আপনার কাজের অভিজ্ঞতা বিস্তারিতভাবে লিখুন..."
                  />
                </div>
                <div>
                  <label className="admin-label">ক্যারিয়ার ফোকাস / উদ্দেশ্য (বাংলা)</label>
                  <RichTextEditor
                    value={form.careerGoals_bn || ''}
                    onChange={(val) => setForm({ ...form, careerGoals_bn: val })}
                    minHeight="80px"
                    placeholder="যেমন: আধুনিক ও স্কেলেবল সফটওয়্যার সমাধান তৈরিতে নিবেদিত..."
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Availability & Status Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <CheckCircle2 size={18} />
            <span>Availability & Status</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', alignItems: 'center' }}>
            <div>
              <label className="admin-label">Availability Text</label>
              <input
                className="admin-input"
                value={form.availability || ''}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
                placeholder="e.g. Available for freelance projects"
              />
            </div>
            <div style={{ paddingTop: '1.2rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', userSelect: 'none' }}>
                <input
                  type="checkbox"
                  style={{ width: '18px', height: '18px' }}
                  checked={!!form.isAvailable}
                  onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                />
                <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>Show availability badge publicly</span>
              </label>
            </div>
          </div>
        </div>

        {/* Resume / CV Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <Upload size={18} />
            <span>Resume / CV</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label className="admin-label">Upload PDF (&lt; 700 KB) or Paste External URL</label>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="file"
                accept="application/pdf"
                id="resume-file-input"
                style={{ fontSize: '0.88rem' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (file.size > 700 * 1024) {
                    alert('PDF must be under 700 KB for direct upload. For larger files, paste a Google Drive or GitHub link.');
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
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.75rem' }}
                  onClick={() => setForm((prev) => ({ ...prev, resumeUrl: '' }))}
                >
                  <Trash2 size={14} />
                  <span>Remove Resume</span>
                </button>
              )}
            </div>
            <input
              className="admin-input"
              placeholder="https://... (or uploaded PDF data)"
              value={form.resumeUrl?.startsWith('data:') ? 'Uploaded PDF stored (click Save Profile)' : form.resumeUrl || ''}
              onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
            />
          </div>
        </div>

        {/* Social Links Card */}
        <div className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontWeight: 600 }}>
            <Share2 size={18} />
            <span>Social & Online Presence</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Github size={14} /> GitHub
              </label>
              <input
                className="admin-input"
                placeholder="https://github.com/username"
                value={form.socials?.github || ''}
                onChange={(e) => setForm({ ...form, socials: { ...form.socials, github: e.target.value } })}
              />
            </div>
            <div>
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Linkedin size={14} /> LinkedIn
              </label>
              <input
                className="admin-input"
                placeholder="https://linkedin.com/in/username"
                value={form.socials?.linkedin || ''}
                onChange={(e) => setForm({ ...form, socials: { ...form.socials, linkedin: e.target.value } })}
              />
            </div>
            <div>
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Twitter size={14} /> Twitter / X
              </label>
              <input
                className="admin-input"
                placeholder="https://x.com/username"
                value={form.socials?.twitter || ''}
                onChange={(e) => setForm({ ...form, socials: { ...form.socials, twitter: e.target.value } })}
              />
            </div>
            <div>
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Globe size={14} /> Personal Website
              </label>
              <input
                className="admin-input"
                placeholder="https://yourwebsite.com"
                value={form.socials?.website || ''}
                onChange={(e) => setForm({ ...form, socials: { ...form.socials, website: e.target.value } })}
              />
            </div>
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem' }}>
          <button type="submit" className="admin-btn admin-btn-primary" disabled={saving} style={{ minWidth: '140px', padding: '0.7rem 1.5rem' }}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}
