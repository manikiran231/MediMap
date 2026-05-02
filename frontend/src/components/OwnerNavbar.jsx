import { useNavigate } from "react-router-dom";
import "../styles/OwnerNavbar.css";

const OwnerNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("ownerToken");
    navigate("/");
  };

  return (
    <nav className="owner-navbar">
      <div className="owner-navbar-container">
        <div className="owner-navbar-brand">
          <h1 className="owner-logo" onClick={() => navigate("/")}>
            MediMap
          </h1>
          <p className="owner-tagline">
            Medical Store Dashboard
          </p>
        </div>

        <div className="owner-nav-actions">
          

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default OwnerNavbar;