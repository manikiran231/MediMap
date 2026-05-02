import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <h1 className="logo">MediMap</h1>
          <p className="tagline">Find Medicines Near You</p>
        </Link>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleMenu}>
          <span className={menuOpen ? "bar active" : "bar"}></span>
          <span className={menuOpen ? "bar active" : "bar"}></span>
          <span className={menuOpen ? "bar active" : "bar"}></span>
        </div>

        {/* Links */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/about-us"
            className={`nav-link ${location.pathname === "/about-us" ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>

          <Link
            to="/contact-us"
            className={`nav-link ${location.pathname === "/contact-us" ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

          <Link
            to="/owner-login"
            className={`nav-login ${location.pathname === "/owner-login" ? "active-login" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Store Login
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;