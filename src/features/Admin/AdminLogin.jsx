import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ShieldCheck, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { loginAdmin, createFirstAdmin } from '../../services/firebase/authService';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const [mode, setMode] = useState('login'); // 'login' | 'setup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { refreshAdminStatus } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'setup') {
        await createFirstAdmin(email, password);
      } else {
        await loginAdmin(email, password);
      }
      await refreshAdminStatus();
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f8fafc', color: '#0f172a', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', color: '#64748b', marginBottom: '1rem' }}>
          <ArrowLeft size={15} /> Back to Portfolio
        </Link>

        <div className="admin-card" style={{ marginBottom: 0 }}>
          {/* Mode Tabs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '6px' }}>
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              style={{
                padding: '0.5rem',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                background: mode === 'login' ? '#ffffff' : 'transparent',
                color: mode === 'login' ? '#0f172a' : '#64748b',
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('setup'); setError(''); }}
              style={{
                padding: '0.5rem',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                background: mode === 'setup' ? '#ffffff' : 'transparent',
                color: mode === 'setup' ? '#0f172a' : '#64748b',
              }}
            >
              Create Admin
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            {mode === 'setup' ? <ShieldCheck size={20} /> : <Lock size={19} />}
            <h1 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {mode === 'setup' ? 'Create Admin Account' : 'Admin Sign In'}
            </h1>
          </div>

          <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '1.25rem' }}>
            {mode === 'setup'
              ? 'Create your administrator account and initialize Firestore.'
              : 'Sign in with your administrator credentials from any device.'}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', fontWeight: 500 }}>Email</label>
              <input
                type="email"
                className="admin-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', fontWeight: 500 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="admin-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label="Toggle password visibility"
                  style={{
                    position: 'absolute',
                    right: '0.6rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#64748b',
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <div style={{ color: '#dc2626', fontSize: '0.85rem' }}>{error}</div>}

            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              style={{ justifyContent: 'center', marginTop: '0.25rem' }}
              disabled={loading}
            >
              {loading ? 'Please wait...' : mode === 'setup' ? 'Create Admin Account' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
