export default function StatusBadge({ status = 'unknown' }) {
  const value = String(status).toLowerCase();
  const kind = ['healthy', 'ok', 'success', 'active', 'connected', 'allowed'].some((x) =>
    value.includes(x)
  )
    ? 'success'
    : ['failed', 'error', 'blocked', 'critical', 'denied'].some((x) => value.includes(x))
    ? 'danger'
    : ['warning', 'pending', 'degraded'].some((x) => value.includes(x))
    ? 'warning'
    : 'neutral';

  return (
    <span className={`status-badge status-${kind}`}>
      <i />
      {status}
    </span>
  );
}