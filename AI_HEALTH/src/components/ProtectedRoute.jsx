
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function ProtectedRoute() {

  const { user } = useAuth();

  // If the user is not logged in, redirect to login.
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
