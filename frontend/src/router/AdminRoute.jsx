import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import Loading from "../pages/Loading/Loading";

const AdminRoute = ({ children }) => {
  const { user, loading, role } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <Loading />;

  // Must be logged in + must be admin
  if (user && role === "admin") {
    return children;
  }

  // If logged in but not admin → unauthorized
  if (user && role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  // If not logged in → redirect to login
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AdminRoute;
