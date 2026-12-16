import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Spinner } from "@nextui-org/react";
import { useAuth } from "../../../features/auth/context/AuthContext";

const RequireRole = ({ allowedRoles = [0, 2] }) => {
  const { user, isAuthenticated, isAuthLoading } = useAuth();
  const location = useLocation();

  if (isAuthLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[300px]">
        <Spinner color="secondary" size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/home" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default RequireRole;
