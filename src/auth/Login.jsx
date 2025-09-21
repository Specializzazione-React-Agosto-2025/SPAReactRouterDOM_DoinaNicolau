import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/"); // redirect in homepage
  };


  return (

    <form onSubmit={handleSubmit} className="mt-4">
      <h2>Login</h2>
      <input type="email" placeholder="Email" className="form-control mb-2" />
      <input type="password" placeholder="Password" className="form-control mb-2" />
      <button type="submit" className="btn btn-primary">Login</button>
    </form>
  );
}