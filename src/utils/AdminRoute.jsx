import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/inicio-sesion" />; // no logueado

  return user.rol === 'admin' ? children : <Navigate to="/" />; // no admin
};

export default AdminRoute;
