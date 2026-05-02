import "../styles/loader.css";

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p className="loader-text">Finding nearby pharmacies...</p>
    </div>
  );
};

export default Loader;
