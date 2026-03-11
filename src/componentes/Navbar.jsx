import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Mi App React</h2>

      <div>
        <Link to="/">Login</Link>
        <Link to="/registro">Registro</Link>
        <Link to="/usuario">Usuarios</Link>
      </div>
    </nav>
  );
}

export default Navbar;
