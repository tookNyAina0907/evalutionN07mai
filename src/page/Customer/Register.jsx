import { Link ,useNavigate} from "react-router-dom";
import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import {registerCustomer} from "../../service/authservice";
function Register() {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const firstName = formData.get("Fname");
    const lastName = formData.get("lastname");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");
    try {      
      const data = await registerCustomer(firstName, lastName, email, password, confirmPassword)
      console.log("Registration success:", data);
      navigate("/");
    } catch (error) {
      console.error("Registration error:", error.response?.data || error.message);
    }
  };
  return (
    <div>
      <h1>Register</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="Fname">FirstName:</label>
                <input type="text" id="Fname" name="Fname" required />
            </div>
            <div>
                <label htmlFor="lastname">LastName:</label>
                <input type="text" id="lastname" name="lastname" required />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required />
            </div>
            <div>
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input type="password" id="confirmPassword" name="confirmPassword" required />
            </div>
            <button type="submit">Register</button>
        </form>
        <Link to="/">Already have an account? Login here</Link>
    </div>
  );
}
export default Register;