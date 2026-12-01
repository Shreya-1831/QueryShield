import * as Icons from 'lucide-react';
import React from 'react';

export default function StatCard({ label, value, detail, icon = 'Activity' }) {
  let IconComponent = null;

  if (React.isValidElement(icon)) {
    IconComponent = () => icon;
  } else {
    const ResolvedIcon = Icons[icon] || Icons.Activity;
    IconComponent = () => <ResolvedIcon size={19} />;
  }

  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <span className="stat-icon">
          <IconComponent />
        </span>
      </div>
      <strong>{value ?? '—'}</strong>
      {detail && <p>{detail}</p>}
    </article>
  );
}