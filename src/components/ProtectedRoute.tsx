import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
 
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'user' | 'owner';
}
 
export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
 
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
 
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
 
  // Check role-based access
  if (requiredRole && user.role !== requiredRole) {
    // Redirect based on user role
    if (user.role === 'user') {
      return <Navigate to="/" replace />;
    } else if (user.role === 'owner') {
      return <Navigate to="/dashboard" replace />;
    }
    // Fallback redirect
    return <Navigate to="/" replace />;
  }
 
  return <>{children}</>;
}
 