import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to="/">Inicio</Link>
      {!user && (
        <>
          <Link to="/inicio-sesion">Login</Link>
          <Link to="/registro">Registro</Link>
        </>
      )}
      {user && (
        <>
          <Link to="/productos">Productos</Link>
          {user.rol === 'admin' && <Link to="/usuarios">Usuarios</Link>}
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
