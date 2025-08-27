import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../utils/authContext';

export default function PublicRoute() {
  const { user } = useAuth();
  return user ? <Navigate to="/" /> : <Outlet />;
}
