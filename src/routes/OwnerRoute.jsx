import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AuthContext";

const OwnerRoute = ({ children }) => {
  const { user, loading } = useContext(AppContext);
  if (loading) {
    return <div className="p-6">Checking access...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.isAirlineOwner) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default OwnerRoute;
