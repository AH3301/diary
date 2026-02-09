import { Navigate } from "react-router-dom";

export default function RequireAuth({ children }) {
  const token = sessionStorage.getItem("accessToken");
  return token ? children : <Navigate to="/login" replace />;
}
