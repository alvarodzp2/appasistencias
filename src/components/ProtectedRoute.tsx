import React from "react";
import { Route, Redirect, RouteProps } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type PRProps = RouteProps & { component: React.ComponentType<any> };

export default function ProtectedRoute({ component: Comp, ...rest }: PRProps) {
  const { user } = useAuth();
  return (
    <Route
      {...rest}
      render={(props) => (user ? <Comp {...props} /> : <Redirect to="/login" />)}
    />
  );
}
