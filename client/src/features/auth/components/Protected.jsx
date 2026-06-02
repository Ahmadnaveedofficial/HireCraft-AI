import { useAuth } from "../hooks/useAuth.js";
import { Navigate } from "react-router";
import "../style/protected.scss";

const Protected = ({ children }) => {
  const { loading, user } = useAuth();

  if (loading) {
    return (
      <main className="loader-screen">
        <div className="spinner" />
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default Protected;