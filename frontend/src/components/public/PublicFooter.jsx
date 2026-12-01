import { Link } from 'react-router-dom';
import Logo from '../common/Logo.jsx';

export default function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>Private AI. Trusted Data. Local Control.</p>
          <p className="muted small">
            Designed for secure, on-premise natural-language database access.
          </p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link to="/features">Features</Link>
          <Link to="/security">Security</Link>
          <Link to="/docs">Documentation</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <strong>Company</strong>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} QueryShield</span>
        <span>Local-first by design.</span>
      </div>
    </footer>
  );
}