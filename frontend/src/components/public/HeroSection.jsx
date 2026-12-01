import { ArrowRight, ShieldCheck, LockKeyhole, Database, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-pill">
            <Sparkles size={14} /> PRIVATE AI · ON-PREMISE SECURITY
          </div>
          <h1>
            Ask your data anything.
            <span> Keep your data protected.</span>
          </h1>
          <p className="hero-description">
            Turn natural-language questions into useful database insights—with identity-aware access, SQL validation, and privacy controls inside your own infrastructure.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" to="/access">
              <span>Open Workspace</span>
              <ArrowRight size={17} />
            </Link>
            <Link className="button button-secondary button-large" to="/features">
              Explore features
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <ShieldCheck size={16} /> Policy-enforced access
            </span>
            <span>
              <LockKeyhole size={16} /> Local-first AI
            </span>
            <span>
              <Database size={16} /> Read-only workflow
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="preview-window">
            <div className="preview-top">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span>QueryShield workspace</span>
              <span className="status-dot">● Local</span>
            </div>
            <div className="preview-body">
              <div className="preview-label">YOUR QUESTION</div>
              <div className="prompt-box">Show a summary of employees by department</div>
              <div className="pipeline">
                <span className="pipeline-icon">
                  <ShieldCheck size={17} />
                </span>
                <div>
                  <strong>Policy checks passed</strong>
                  <small>Identity · Role · Authorized schema</small>
                </div>
                <span className="mini-status">Checked</span>
              </div>
              <div className="sql-box">
                <span>VALIDATED SQL · READ ONLY</span>
                <code>
                  SELECT department, COUNT(*)
                  <br />
                  FROM authorized_view
                  <br />
                  GROUP BY department;
                </code>
              </div>
              <div className="result-preview">
                <div>
                  <strong>Department summary</strong>
                  <small>Illustrative sample output</small>
                </div>
                <div className="bars">
                  <i style={{ height: '48%' }} />
                  <i style={{ height: '78%' }} />
                  <i style={{ height: '62%' }} />
                  <i style={{ height: '90%' }} />
                  <i style={{ height: '38%' }} />
                </div>
              </div>
              <p className="preview-note">Illustrative preview · not live database results</p>
            </div>
          </div>
          <div className="floating-chip chip-one">
            <ShieldCheck size={16} /> Access-aware
          </div>
          <div className="floating-chip chip-two">
            <LockKeyhole size={16} /> Privacy checked
          </div>
        </div>
      </div>
    </section>
  );
}