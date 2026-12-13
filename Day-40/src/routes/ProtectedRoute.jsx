import React from "react";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const idAdmin = false;

  if (!idAdmin) {
    return <Navigate to={"/"} />;
  }

  return children;
};

export default ProtectedRoute;
