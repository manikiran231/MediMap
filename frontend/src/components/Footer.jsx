import { Link } from "react-router-dom";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2 className="footer-logo">MediMap</h2>
          <p className="footer-description">
            Helping you find medicines and nearby pharmacies quickly and reliably.
            Your trusted healthcare companion.
          </p>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/about-us" className="footer-link">About Us</Link>
          <Link to="/contact-us" className="footer-link">Contact Us</Link>
          <Link to="/terms" className="footer-link">Terms & Conditions</Link>
        </div>
        <div className="footer-section">
          <h3 className="footer-heading">Services</h3>
          <p className="footer-link">Medicine Search</p>
          <p className="footer-link">Nearby Pharmacies</p>
          <p className="footer-link">Real-time Availability</p>
          <p className="footer-link">Store Dashboard</p>
        </div>
        <div className="footer-section">
          <h3 className="footer-heading">Contact</h3>
          <p>Email: support@medimap.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>

          <div className="social-icons">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} MediMap. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;