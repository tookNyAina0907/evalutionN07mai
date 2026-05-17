import { loginAdmin } from "../../service/admin/authAdminService";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
// import { Link } from "react-router-dom";
import { useEffect } from "react";
function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("tokyrandrina@gmail.com");
  const [password, setPassword] = useState("tooknyaina");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const emaildata = formData.get("email");
    const passworddata = formData.get("password");
    try {
      const data = await loginAdmin(emaildata, passworddata);
      console.log("Login success:", data);
      localStorage.setItem("adminToken", data.token);
      navigate("/admin-accueil");
    }
      catch (error) {
        console.error("Login error:", error.response?.data || error.message);
      }
  };
  return (
    <div>
        <h1>Login Admin</h1>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" placeholder="Email" name="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="Password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button type="submit">Login</button>
        </form>
    </div>
  );
}
export default AdminLogin;