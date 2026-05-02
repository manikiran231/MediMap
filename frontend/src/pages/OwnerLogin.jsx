import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/auth.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const OwnerLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/owners/login`, formData);

      localStorage.setItem("ownerToken", res.data.token);
      navigate("/owner-dashboard");

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <><Navbar />
      <div className="auth-container">
        <div className="auth-card">
          <h2>Store Owner Login</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button type="submit">Login</button>
          </form>

          <div className="auth-links">
            <Link to="/forgot-password" className="auth-forgot">
              Forgot Password?
            </Link>

            <p className="auth-register">
              New here?
              <Link to="/owner-register"> Create an account</Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OwnerLogin;