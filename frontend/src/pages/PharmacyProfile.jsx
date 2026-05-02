import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/PharmacyProfile.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const PharmacyProfile = () => {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [pharmacy, setPharmacy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fadeIn, setFadeIn] = useState(false);
  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/pharmacy-details/${placeId}`
      );

      if (response.data.success) {
        setPharmacy(response.data.data);
      } else {
        setError(response.data.message || "Failed to fetch details");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Error fetching pharmacy details"
      );
    } finally {
      setLoading(false);
      setTimeout(() => setFadeIn(true), 50); // smooth fade animation
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [placeId]);
  const handleBack = () => {
    if (location.state) {
      navigate("/", { state: location.state });
    } else {
      navigate(-1);
    }
  };
  if (loading) {
    return (
      <div className="spinner-container">
        <div className="medical-spinner"></div>
        <p className="loading-text">Fetching Pharmacy Details...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="error-container">
        <p className="error">{error}</p>
        <div className="error-actions">
          <button className="retry-btn" onClick={fetchDetails}>
            Retry
          </button>
          <button className="back-btn" onClick={handleBack}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }
  return (
    <>
    <Navbar/>
    <div className={`profile-container ${fadeIn ? "fade-in" : ""}`}>

      <button className="back-btn" onClick={handleBack}>
        ← Back
      </button>

      <div className="profile-card">
        <h1 className="pharmacy-name">{pharmacy?.name}</h1>

        <div className="info-grid">
          <div className="info-item">
            <span className="label">Address</span>
            <span>{pharmacy?.formatted_address || "N/A"}</span>
          </div>

          <div className="info-item">
            <span className="label">Phone</span>
            <span>
              {pharmacy?.formatted_phone_number ? (
                <a href={`tel:${pharmacy.formatted_phone_number}`}>
                  {pharmacy.formatted_phone_number}
                </a>
              ) : (
                "N/A"
              )}
            </span>
          </div>

          <div className="info-item">
            <span className="label">Website</span>
            <span>
              {pharmacy?.website ? (
                <a href={pharmacy.website} target="_blank" rel="noreferrer">
                  Visit Website
                </a>
              ) : (
                "N/A"
              )}
            </span>
          </div>

          <div className="info-item">
            <span className="label">Rating</span>
            <span>
              {pharmacy?.rating ? `${pharmacy.rating} ⭐` : "N/A"}
            </span>
          </div>

          <div className="info-item">
            <span className="label">Distance</span>
            <span>
              {pharmacy?.distanceText || "N/A"} (
              {pharmacy?.duration || "N/A"})
            </span>
          </div>

          <div className="info-item">
            <span className="label">Medicine Availability</span>
            <span
              className={
                pharmacy?.available ? "available" : "unavailable"
              }
            >
              {pharmacy?.available ? "✓ Available" : "✗ Not Available"}
            </span>
          </div>
        </div>
        <div className="opening-section">
          <h3>Opening Hours</h3>
          {pharmacy?.opening_hours?.weekday_text ? (
            <ul className="opening-hours">
              {pharmacy.opening_hours.weekday_text.map((day, i) => (
                <li key={i}>{day}</li>
              ))}
            </ul>
          ) : (
            <p>N/A</p>
          )}
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default PharmacyProfile;