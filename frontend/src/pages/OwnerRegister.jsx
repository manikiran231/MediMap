import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/auth.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const OwnerRegister = () => {

  const [location, setLocation] = useState({
    latitude: null,
    longitude: null
  });

  const [formData, setFormData] = useState({
    storeName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(
        (position) => {

          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });

        },
        (error) => {
          console.error("Location error:", error);
        }
      );

    }

  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!location.latitude) {
      alert("Please allow location access");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/owners/register`,
        {
          ...formData,
          latitude: location.latitude,
          longitude: location.longitude
        }
      );

      alert(res.data.message);

    } catch (error) {

      alert(error.response?.data?.message || "Registration failed");

    }

  };

  return (
    <>
      <Navbar />

      <div className="auth-container">
        <div className="auth-card">

          <h2>Register Your Medical Store</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="storeName"
              placeholder="Store Name"
              onChange={handleChange}
              required
            />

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

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />

            <button type="submit">Register</button>

          </form>

          <p className="auth-links">
            Already have an account? <Link to="/owner-login">Login</Link>
          </p>

        </div>
      </div>

      <Footer />
    </>
  );

};

export default OwnerRegister;