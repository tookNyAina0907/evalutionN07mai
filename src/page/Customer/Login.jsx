import { Link , useNavigate} from "react-router-dom";
import { useState } from "react";
import { loginCustomer } from "../../service/authservice";
function Login() {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const data = await loginCustomer(email, password);

      console.log("Login success:", data);

      localStorage.setItem("token", data.token);
      navigate("/Categorie");
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
        </div>

        <button type="submit">Login</button>
      </form>

      <Link to="/register">
        Don't have an account? Register here
      </Link>
    </div>
  );
}

export default Login;