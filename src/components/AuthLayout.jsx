import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="container mt-5">
      <h1>Area Autenticazione</h1>
      <nav>
        <Link to="/auth/login">Login</Link> |{" "}
        <Link to="/auth/register">Register</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}