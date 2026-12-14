import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { MyAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { loggedInUser } = useContext(MyAuth);

  if (!loggedInUser) {
    return <Navigate to={"/"} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
