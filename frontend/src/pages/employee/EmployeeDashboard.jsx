import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareText, History, ShieldCheck, Database, BrainCircuit } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatCard from '../../components/app/StatCard.jsx';
import useAuth from '../../hooks/useAuth.js';

export default function EmployeeDashboard() {
  const { user } = useAuth();

  return (
    <>
      <PageHeader
        eyebrow="EMPLOYEE WORKSPACE"
        title={`Welcome${user?.display_name || user?.name ? ', ' + (user.display_name || user.name) : ''}`}
        description="Explore only the data your verified identity is authorized to access."
      />

      <div className="stats-grid">
        <StatCard
          label="Identity"
          value="Verified"
          detail="Resolved by local backend"
          icon={<ShieldCheck size={20} />}
        />
        <StatCard
          label="Query mode"
          value="Read-only"
          detail="SELECT operations only"
          icon={<Database size={20} />}
        />
        <StatCard
          label="AI runtime"
          value="Local"
          detail="Configured on-premise model"
          icon={<BrainCircuit size={20} />}
        />
      </div>

      <div className="quick-actions">
        <Link to="/app/query" className="quick-action">
          <MessageSquareText size={20} />
          <div>
            <strong>Ask a data question</strong>
            <p>Use natural language to query authorized data.</p>
          </div>
          <ArrowRight size={18} />
        </Link>
        <Link to="/app/history" className="quick-action">
          <History size={20} />
          <div>
            <strong>Query history</strong>
            <p>Review available past conversations.</p>
          </div>
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="notice-card">
        <ShieldCheck size={18} style={{ flex: 'none', color: 'var(--accent)' }} />
        <p>
          All query permissions, SQL checks, and privacy filtering must be enforced by the FastAPI backend.
        </p>
      </div>
    </>
  );
}