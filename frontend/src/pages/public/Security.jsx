import Container from '../../components/common/Container.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import {
  ShieldCheck,
  KeyRound,
  ScanSearch,
  EyeOff,
  ClipboardCheck,
  Server,
} from 'lucide-react';

const items = [
  [
    'Trusted identity',
    'Resolve Windows/AD identity and role before granting access.',
    ShieldCheck,
  ],
  [
    'Role-aware database access',
    'Use least-privilege database permissions and server-side policies.',
    KeyRound,
  ],
  [
    'SQL validation',
    'Parse and validate generated statements before any execution.',
    ScanSearch,
  ],
  [
    'Privacy filtering',
    'Scan and mask sensitive results before they reach the interface.',
    EyeOff,
  ],
  [
    'Auditability',
    'Record security-relevant decisions and query metadata.',
    ClipboardCheck,
  ],
  [
    'Local deployment',
    'Keep inference and sensitive processing inside approved infrastructure.',
    Server,
  ],
];

export default function Security() {
  return (
    <section className="page-section">
      <Container>
        <SectionHeading
          eyebrow="SECURITY"
          title="Defense in depth, not trust in a prompt"
          description="The AI proposes. The policy engine and database decide."
        />
        <div className="feature-grid">
          {items.map(([title, description, Icon]) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="notice-card" style={{ marginTop: '32px' }}>
          <div>
            <strong>Deployment requirement</strong>
            <p>
              Validate Windows/AD identity integration, database grants, network boundaries, model downloads, and logs before production use.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}