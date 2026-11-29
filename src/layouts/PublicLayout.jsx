import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PageTransition from '../animations/PageTransition';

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
  const [menuOpen, setMenuOpen] = useState(false);

  if (loading) {
    return <div style={{ minHeight: '100vh' }} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="pub-header">
        <div className="container pub-nav">
          <Link to="/" className="pub-logo">
            {settings.logoText || 'DevFolio'}
            <span>.</span>
          </Link>

          <button
            className="pub-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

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
            <strong>{profile.name}</strong> — {settings.footerText}
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Link to="/services">Services</Link>
            <Link to="/education">Education</Link>
            <Link to="/testimonials">Testimonials</Link>
            <Link to="/admin" title="Admin CMS" aria-label="Admin CMS" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <Lock size={15} />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
