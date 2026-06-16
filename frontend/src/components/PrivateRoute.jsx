import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={{ minHeight:'70vh', display:'flex', alignItems:'center',
      justifyContent:'center', color:'var(--gold)', fontFamily:'var(--font-display)', fontSize:26 }}>
      Loading…
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
