import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import Loading from "../pages/Loading/Loading";

const CustomerRoute = ({ children }) => {
  const { user, loading, role } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <Loading />;

  // Must be logged in + must be customer
  if (user && role === "customer") {
    return children;
  }

  // Logged in but admin cannot access customer routes
  if (user && role !== "customer") {
    return <Navigate to="/unauthorized" replace />;
  }

  // Not logged in
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default CustomerRoute;
