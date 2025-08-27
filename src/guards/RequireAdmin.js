
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { USER_ROLE } from '../utils/constants';

export default function RequireAdmin({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== USER_ROLE.ADMIN) return <Navigate to="/unauthorized" replace />;
  return children;
}
