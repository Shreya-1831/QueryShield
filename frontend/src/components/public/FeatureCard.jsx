import * as Icons from 'lucide-react';
import React from 'react';

export default function FeatureCard({ icon = 'ShieldCheck', title, description }) {
  let IconComponent = null;

  if (React.isValidElement(icon)) {
    IconComponent = () => icon;
  } else {
    const ResolvedIcon = Icons[icon] || Icons.ShieldCheck;
    IconComponent = () => <ResolvedIcon size={22} />;
  }

  return (
    <article className="feature-card">
      <div className="feature-icon">
        <IconComponent />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}