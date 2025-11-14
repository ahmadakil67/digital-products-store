import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router"; 
import { AuthContext } from "../contexts/AuthContext";
import Loading from "../pages/Loading/Loading"; // your loading component

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext); // useContext for getting the user
  const location = useLocation();

  if (loading) {
    return <Loading />;
  }

  if (user && user?.email) {
    return children;
  }

  // Redirect to login and store the current location in state
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivateRoute;
