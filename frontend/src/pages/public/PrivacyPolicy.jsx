import Container from '../../components/common/Container.jsx';

export default function PrivacyPolicy() {
  return (
    <section className="page-section">
      <Container className="legal-content">
        <p className="eyebrow">LEGAL</p>
        <h1>Privacy Policy</h1>
        <p>
          This template is not legal advice and must be reviewed for your organization before deployment.
        </p>

        <h2>Local processing</h2>
        <p>
          QueryShield is designed for on-premise processing. The actual deployment must be verified to ensure prompts, query results, credentials, and logs are not sent to unapproved external services.
        </p>

        <h2>Operational logs</h2>
        <p>
          Audit records may contain sensitive metadata. Define access controls, retention, and deletion procedures before production use.
        </p>

        <h2>Contact</h2>
        <p>
          Replace this section with your organization's approved privacy contact and policy.
        </p>
      </Container>
    </section>
  );
}