import Container from '../../components/common/Container.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { Link } from 'react-router-dom';

const docs = [
  [
    'Getting started',
    'Install frontend dependencies, start FastAPI, and configure the local API base URL.',
  ],
  [
    'Identity and database access',
    'Verify Windows identity mapping, role resolution, and role-appropriate database grants.',
  ],
  [
    'Secure query workflow',
    'Check prompt handling, intent classification, authorized schema, SQL validation, and privacy filtering.',
  ],
  [
    'Operations',
    'Monitor FastAPI, MySQL, Ollama, resource usage, audit events, and alerts.',
  ],
];

export default function Documentation() {
  return (
    <section className="page-section">
      <Container>
        <SectionHeading
          eyebrow="DOCUMENTATION"
          title="Build and operate QueryShield"
          description="A starting point for local setup and system behavior."
        />
        <div className="docs-list">
          {docs.map(([title, description], i) => (
            <article className="doc-card" key={title}>
              <span className="doc-number">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="notice-card">
          <div>
            <strong>Configuration reminder</strong>
            <p>
              The actual API paths must match the FastAPI routers in your existing backend. This frontend template does not create missing backend endpoints.
            </p>
          </div>
        </div>
        <p style={{ marginTop: '20px' }}>
          <Link to="/faq">Read frequently asked questions →</Link>
        </p>
      </Container>
    </section>
  );
}