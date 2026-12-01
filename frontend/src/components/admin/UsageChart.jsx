import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function UsageChart({ data = [] }) {
  if (!data.length) {
    return <p className="muted">Usage metrics are not available.</p>;
  }

  return (
    <div style={{ width: '100%', height: 260 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
          <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              borderRadius: '8px',
              color: 'var(--text)',
              fontSize: '0.85rem',
            }}
          />
          <Area dataKey="count" stroke="var(--accent)" fill="var(--accent-soft)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}