import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Menu, X, Lock, Terminal, Code2, Cpu, Sparkles, Laptop } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../animations/PageTransition';
import ThemeToggle from '../components/ThemeToggle';

const LOGO_ICONS = {
  Terminal,
  Code2,
  Cpu,
  Sparkles,
  Laptop,
};

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { settings, profile, loading } = usePortfolio();
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  if (loading) {
    return <div style={{ minHeight: '100vh' }} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)', color: 'var(--text)' }}>
      <header className="pub-header">
        <div className="container pub-nav">
          <Link to="/" className="pub-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            {settings.logoType === 'image' && settings.logoImageUrl ? (
              <img
                src={settings.logoImageUrl}
                alt={settings.siteTitle || 'Logo'}
                style={{ maxHeight: '34px', maxWidth: '140px', objectFit: 'contain' }}
              />
            ) : settings.logoType === 'icon' ? (
              <>
                {(() => {
                  const IconComp = LOGO_ICONS[settings.logoIcon] || Terminal;
                  return <IconComp size={22} style={{ color: 'var(--accent)' }} />;
                })()}
                <span>{settings.logoText || 'DevFolio'}</span>
              </>
            ) : (
              <>
                {settings.logoText || 'DevFolio'}
                <span>.</span>
              </>
            )}
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              onClick={toggleLang}
              className="theme-toggle"
              aria-label="Toggle language"
              title="Switch language (EN / বাংলা)"
              style={{ fontSize: '0.78rem', fontWeight: 600, padding: '0.35rem 0.6rem' }}
            >
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>
            <ThemeToggle size={18} />
            <button
              className="pub-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className={`pub-links ${menuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <footer className="pub-footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong>{t(profile.name, profile.name_bn)}</strong> — {t(settings.footerText, settings.footerText_bn)}
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Link to="/services">{t('Services', 'সার্ভিসেস')}</Link>
            <Link to="/education">{t('Education', 'শিক্ষা')}</Link>
            <Link to="/testimonials">{t('Testimonials', 'টেস্টিমোনিয়াল')}</Link>
            <Link to="/admin" title="Admin CMS" aria-label="Admin CMS" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <Lock size={15} />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
