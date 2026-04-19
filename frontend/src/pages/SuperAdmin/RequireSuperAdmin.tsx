import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useToken } from "../../context/TokenContext";

export const RequireSuperAdmin = ({ children }: { children: ReactNode }) => {
  const { token, decodedToken } = useToken();
  if (!token) return <Navigate to="/auth/login" replace />;
  if (decodedToken.role !== "super-admin")
    return <Navigate to="/" replace />;
  return <>{children}</>;
};
