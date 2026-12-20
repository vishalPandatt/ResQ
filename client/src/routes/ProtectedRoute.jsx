
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, user, authLoading } = useAuth();

  // Wait until the saved login session is verified
  if (authLoading) {
    return <div className="route-loading">Loading...</div>;
  }

  // Redirect logged-out users
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check user permissions
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
