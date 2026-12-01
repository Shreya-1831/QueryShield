import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Database, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react';
import useAuth from '../../hooks/useAuth.js';
import { checkDatabaseAccess } from '../../services/authService.js';
import Logo from '../../components/common/Logo.jsx';
import ThemeToggle from '../../components/common/ThemeToggle.jsx';

export default function DatabaseAccessPage() {
  const { user, status } = useAuth();
  const [state, setState] = useState('idle');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function verify() {
    setState('loading');
    setMessage('');
    try {
      const id = user?.employee_id || user?.employeeId || user?.employeeID;
      if (!id) {
        throw new Error('The verified identity response did not include an Employee ID.');
      }
      const result = await checkDatabaseAccess(id);
      setState('success');
      setMessage(result.message || 'Database access check completed.');
    } catch (e) {
      setState('error');
      setMessage(e.userMessage || e.message || 'Database access check failed.');
    }
  }

  return (
    <main className="access-screen">
      <div className="access-top">
        <Logo />
        <ThemeToggle />
      </div>

      <section className="access-card">
        <div className="access-icon">
          <Database size={28} />
        </div>
        <p className="eyebrow">DATABASE AUTHORIZATION</p>
        <h1>Confirm database access</h1>
        <p className="muted">
          Identity must be verified before the backend checks database authorization and role policy.
        </p>

        {status !== 'authenticated' ? (
          <p className="inline-alert">Verify your Windows identity first.</p>
        ) : (
          <>
            <div className="identity-details">
              <span>Verified role</span>
              <strong>{user?.role || user?.user_type || 'Backend-resolved role'}</strong>
            </div>

            <button
              type="button"
              className="button button-primary button-full"
              onClick={verify}
              disabled={state === 'loading'}
            >
              {state === 'loading' ? (
                <RefreshCw className="spin" size={16} />
              ) : (
                <ShieldCheck size={16} />
              )}
              <span>
                {state === 'loading' ? 'Checking permissions…' : 'Check database access'}
              </span>
            </button>

            {message && (
              <p className={`inline-alert ${state === 'success' ? 'alert-success' : ''}`}>
                {message}
              </p>
            )}

            {state === 'success' && (
              <button
                type="button"
                className="button button-secondary button-full"
                onClick={() =>
                  navigate(
                    (user?.role || '').toLowerCase() === 'admin'
                      ? '/admin'
                      : '/app/dashboard'
                  )
                }
                style={{ marginTop: '12px' }}
              >
                Continue to workspace
              </button>
            )}
          </>
        )}

        <div className="security-note">
          <AlertTriangle size={16} style={{ flex: 'none' }} />
          <span>
            The backend must independently enforce role-appropriate database grants. A successful UI check alone is not a security boundary.
          </span>
        </div>

        <Link className="back-link" to="/access">
          ← Identity status
        </Link>
      </section>
    </main>
  );
}