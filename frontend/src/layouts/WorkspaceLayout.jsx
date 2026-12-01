import useAuth from '../hooks/useAuth.js';
import { isAdmin } from '../utils/permissions.js';
import AppLayout from './AppLayout.jsx';
import AdminLayout from './AdminLayout.jsx';

export default function WorkspaceLayout() {
  const { user } = useAuth();

  return isAdmin(user) ? <AdminLayout /> : <AppLayout />;
}