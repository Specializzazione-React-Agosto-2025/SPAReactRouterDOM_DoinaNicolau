import { Link } from "react-router-dom";
import routes from "../router/routes";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light p-3">
      <Link className="navbar-brand" to={routes.home}>Home</Link>
      <Link className="nav-link" to={routes.info}>Info</Link>
      <Link className="nav-link" to="/auth/login">Login</Link>
      <Link className="nav-link" to="/auth/register">Register</Link>
    </nav>
  );
}