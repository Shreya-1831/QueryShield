import Container from '../../components/common/Container.jsx';

export default function Terms() {
  return (
    <section className="page-section">
      <Container className="legal-content">
        <p className="eyebrow">LEGAL</p>
        <h1>Terms of Use</h1>
        <p>
          This placeholder must be reviewed and approved by your organization before deployment.
        </p>

        <h2>Authorized use</h2>
        <p>
          Users may access only data and operations permitted by verified identity, policy, and database grants.
        </p>

        <h2>Read-only operation</h2>
        <p>
          The intended QueryShield query workflow permits read-only SELECT operations. Backend validation and database privileges must enforce this independently.
        </p>

        <h2>Disclaimer</h2>
        <p>
          Do not treat AI-generated SQL or responses as a substitute for backend validation or organizational policy.
        </p>
      </Container>
    </section>
  );
}