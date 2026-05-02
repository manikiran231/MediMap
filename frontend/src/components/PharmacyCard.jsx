import "../styles/card.css";

const PharmacyCard = ({ pharmacy, index, userLat, userLng }) => {
  const handleGetDirections = (pharmacy) => {
    const [lng, lat] = pharmacy.location.coordinates;

    const url = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${lat},${lng}&travelmode=driving`;

    window.open(url, "_blank");
  };
  return (
    <div className="pharmacy-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="card-header">
        <h3 className="pharmacy-name">{pharmacy.name}</h3>
        <div className="badges">
          {pharmacy.rating > 0 && (
            <span className="badge badge-rating">
              ⭐ {pharmacy.rating}
            </span>
          )}
          <span className={`badge ${pharmacy.available ? "badge-available" : "badge-unavailable"}`}>
            {pharmacy.available ? (
              <span className="available">✔ Available</span>
            ) : (
              <span className="unavailable">
                {pharmacy.availableMedicines}/{pharmacy.requestedMedicines} medicines available
              </span>
            )}
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="info-icon">📍</span>
          <p className="info-text">{pharmacy.location.coordinates[0]}, {pharmacy.location.coordinates[1] }</p>
        </div>

        <div className="info-row">
          <span className="info-icon">🚗</span>
          <p className="info-text">
            <strong>{pharmacy.distanceText}</strong> • {pharmacy.duration}
          </p>
        </div>
      </div>

      <div className="card-footer">
        <button className="directions-btn"
          onClick={() => handleGetDirections(pharmacy)}>
          Get Directions
        </button>
      </div>
    </div>
  );
};

export default PharmacyCard;
