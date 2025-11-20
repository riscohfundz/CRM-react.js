import { useNavigate } from "react-router";
import { useEffect } from "react";

const AdminRoute = ({ children }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "admin") {
      navigate("/login");
    }
  }, [navigate, user]);

  // If user is not valid, return nothing until redirect happens
  if (!user || user.role !== "admin") {
    return null;
  }

  return children;
};

export default AdminRoute;
