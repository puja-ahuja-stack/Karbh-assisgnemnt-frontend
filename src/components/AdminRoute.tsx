import { Navigate } from "react-router-dom";

interface AdminRouteProps {
  children: JSX.Element;
}

export function AdminRoute({ children }: AdminRouteProps) {
  const role = localStorage.getItem("role"); // role stored on login

  if (role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
}
