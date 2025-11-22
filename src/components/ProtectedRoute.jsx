import { Navigate } from "react-router";

export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    // Not logged in, redirect
    return <Navigate to="/login" replace />;
  }

  return children; // logged-in user can access
}
