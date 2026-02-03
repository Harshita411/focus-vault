import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-10 text-center text-white">Loading vault...</div>;
  }

  if (!user) {
    // If not logged in, kick them to Login page
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
