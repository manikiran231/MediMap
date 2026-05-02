import "../styles/searchbar.css";

const SearchBar = ({
  value,
  addMedicine,
  medicines,
  removeMedicine,
  onChange,
  onSearch,
  loading,
  locationError,
  suggestions,
  setQuery,
  setSuggestions
}) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div className="searchsection">
      <div className="searchcontainer">
        <h2 className="search-title">Search for Medicines</h2>
        <p className="search-subtitle">
          Find nearby pharmacies with your required medicines
        </p>

        {locationError && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            {locationError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="search-form">
          <div className="search-input-wrapper">
            <span className="capsule-icon"></span>

            <input
              type="text"
              placeholder="Enter medicine name"
              value={value}
              onChange={onChange}
              className="search-input"
              disabled={loading}
            />
            {value && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => {
                  setQuery("");
                  setSuggestions([]);
                }}
              >
                ✕
              </button>
            )}
            {suggestions.length > 0 && (
              <ul className="suggestions">
                {suggestions.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      addMedicine(item);
                      setQuery(item);
                      setSuggestions([]);
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="submit"
            className="search-btn"
            disabled={loading || medicines.length === 0}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Searching...
              </>
            ) : (
              <>
                <span>🔍</span>
                Search
              </>
            )}
          </button>
        </form>
        {medicines.length > 0 && (
          <div className="medicine-cart-container">
            <h4 className="cart-title">Selected Medicines</h4>

            <div className="medicine-cart">
              {medicines.map((medicine, index) => (
                <span key={index} className="medicine-chip">
                  {medicine}
                  <button
                    className="chip-remove"
                    onClick={() => removeMedicine(medicine)}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;