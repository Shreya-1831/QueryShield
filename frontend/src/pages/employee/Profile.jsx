import PageHeader from '../../components/common/PageHeader.jsx';
import useAuth from '../../hooks/useAuth.js';
import { formatDate } from '../../utils/formatters.js';

export default function Profile() {
  const { user, status, refreshIdentity } = useAuth();

  return (
    <>
      <PageHeader
        eyebrow="ACCOUNT"
        title="Verified profile"
        description="Identity details returned by the local backend."
      />

      <section className="panel profile-panel">
        <div className="profile-avatar">
          {(user?.display_name || user?.name || user?.username || 'Q').slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h2>{user?.display_name || user?.name || user?.username || 'Verified user'}</h2>
          <p className="muted">{user?.email || 'No email supplied by identity service'}</p>
        </div>

        <dl className="details-grid">
          <dt>Identity status</dt>
          <dd>{status}</dd>
          <dt>Employee ID</dt>
          <dd>{user?.employee_id || user?.employeeId || 'Not supplied'}</dd>
          <dt>Role</dt>
          <dd>{user?.role || user?.user_type || 'Backend-resolved'}</dd>
          <dt>Windows username</dt>
          <dd>{user?.windows_username || user?.username || 'Not supplied'}</dd>
          <dt>Last refreshed</dt>
          <dd>{formatDate(user?.last_verified_at)}</dd>
        </dl>

        <button
          type="button"
          className="button button-secondary"
          onClick={refreshIdentity}
          style={{ marginTop: '16px' }}
        >
          Refresh identity
        </button>
      </section>
    </>
  );
}