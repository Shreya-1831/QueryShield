import { Link } from 'react-router-dom';
import { MonitorCheck, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react';
import useAuth from '../../hooks/useAuth.js';
import Logo from '../../components/common/Logo.jsx';
import ThemeToggle from '../../components/common/ThemeToggle.jsx';

export default function AccessPage() {
  const { user, status, error, refreshIdentity } = useAuth();
  const role = user?.role || user?.user_type || 'Resolved by backend';

  return (
    <main className="access-screen">
      <div className="access-top">
        <Logo />
        <ThemeToggle />
      </div>

      <section className="access-card">
        <div className="access-icon">
          <MonitorCheck size={28} />
        </div>
        <p className="eyebrow">WINDOWS IDENTITY</p>
        <h1>Verify your workspace access</h1>
        <p className="muted">
          QueryShield checks the identity exposed by its trusted backend. This screen does not collect a separate application password.
        </p>

        <div className="identity-status">
          <span className={`status-indicator ${status === 'authenticated' ? 'is-good' : ''}`} />
          <div>
            <strong>
              {status === 'checking'
                ? 'Checking identity…'
                : status === 'authenticated'
                ? 'Identity verified'
                : status === 'unavailable'
                ? 'API unavailable'
                : 'Identity not verified'}
            </strong>
            <p>
              {status === 'authenticated'
                ? 'The backend returned an authenticated identity.'
                : error || 'Retry after confirming the local API is running.'}
            </p>
          </div>
        </div>

        {status === 'authenticated' && (
          <div className="identity-details">
            <span>Role</span>
            <strong>{role}</strong>
          </div>
        )}

        {status !== 'authenticated' ? (
          <button
            type="button"
            className="button button-primary button-full"
            onClick={refreshIdentity}
          >
            <RefreshCw size={16} />
            <span>Check again</span>
          </button>
        ) : (
          <Link className="button button-primary button-full" to="/database-access">
            <ShieldCheck size={16} />
            <span>Continue to database access</span>
          </Link>
        )}

        <div className="security-note">
          <AlertTriangle size={16} style={{ flex: 'none' }} />
          <span>
            Production note: validate real Windows/AD identity integration. A server process username alone may not identify each browser user.
          </span>
        </div>

        <Link className="back-link" to="/">
          ← Back to website
        </Link>
      </section>
    </main>
  );
}