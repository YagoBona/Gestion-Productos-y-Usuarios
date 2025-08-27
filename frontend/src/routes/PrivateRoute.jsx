import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../utils/authContext';

export default function PrivateRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/inicio-sesion" />;
}
