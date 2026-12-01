import { ShieldCheck, LockKeyhole, ScanSearch, EyeOff } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';

const points = [
  {
    icon: ShieldCheck,
    title: 'Identity before access',
    text: 'Resolve the trusted user identity and role before connecting to protected data.',
  },
  {
    icon: LockKeyhole,
    title: 'Least privilege',
    text: 'Enforce database permissions and row/column policies for every request.',
  },
  {
    icon: ScanSearch,
    title: 'Validate before execution',
    text: 'Reject non-SELECT statements, unsafe SQL, and unauthorized references.',
  },
  {
    icon: EyeOff,
    title: 'Privacy after execution',
    text: 'Inspect and filter results before presenting them to the user.',
  },
];

export default function SecuritySection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="DEFENSE IN DEPTH"
          title="Security at every layer"
          description="QueryShield is designed so no single AI output or UI decision can grant database access."
        />
        <div className="security-grid">
          {points.map((p) => {
            const Icon = p.icon;
            return (
              <article className="security-card" key={p.title}>
                <Icon size={23} style={{ color: 'var(--accent)', flex: 'none' }} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}