
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareText,
  History,
  UserRound,
  ShieldCheck,
  Users,
  KeyRound,
  ClipboardList,
  Siren,
  Activity,
  Cpu,
  Globe,
} from 'lucide-react';
import Logo from '../common/Logo.jsx';

const employee = [
  ['/app/dashboard', 'Dashboard', LayoutDashboard],
  ['/app/query', 'AI Query Workspace', MessageSquareText],
  ['/app/history', 'Query History', History],
  ['/app/profile', 'Profile', UserRound],
];

const admin = [
  ['/admin', 'Admin overview', LayoutDashboard],
  ['/admin/users', 'Users', Users],
  ['/admin/permissions', 'Permissions', KeyRound],
  ['/admin/audit-logs', 'Audit logs', ClipboardList],
  ['/admin/security-events', 'Security events', ShieldCheck],
  ['/admin/health', 'System health', Activity],
  ['/admin/models', 'Model management', Cpu],
  ['/admin/alerts', 'Alerts', Siren],
];

export default function AppSidebar({ admin: adminMode = false }) {
  return (
    <aside className="app-sidebar">
      <Logo to={adminMode ? '/admin' : '/app/dashboard'} />

      {adminMode && (
        <>
          <div className="sidebar-label">ADMINISTRATION</div>
          <nav>
            {admin.map(([to, label, Icon]) => (
              <NavLink
                end
                key={to}
                to={to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </>
      )}

      <div className="sidebar-label">WORKSPACE</div>
      <nav>
        {employee.map(([to, label, Icon]) => (
          <NavLink
            end
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <Globe size={18} />
          <span>Public website</span>
        </Link>
        <div className="sidebar-footnote">
          <ShieldCheck size={16} /> Local-first security
        </div>
      </div>
    </aside>
  );
}
