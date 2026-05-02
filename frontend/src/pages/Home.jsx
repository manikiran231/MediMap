import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import PharmacyCard from "../components/PharmacyCard";
import MediBot from "../components/MediBot";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/home.css";
import debounce from "lodash.debounce";
import { useMemo } from "react";

const Home = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [pharmacies, setPharmacies] = useState([]);
  const [sortBy, setSortBy] = useState("distance");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locationError, setLocationError] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [mediBotOpen, setMediBotOpen] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
        },
        (error) => {
          setLocationError("Location permission denied. Please enable location access.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      setLocationError("Geolocation is not supported by your browser.");
    }
  }, []);

  const addMedicine = (name) => {

    if (medicines.includes(name)) return;

    setMedicines([...medicines, name]);
    setQuery("");
    setSuggestions([]);
  };

  const removeMedicine = (name) => {
    setMedicines(medicines.filter((m) => m !== name));
  };

  const fetchSuggestions = useMemo(
    () =>
      debounce(async (value) => {
        try {
          const res = await axios.get(
           `${import.meta.env.VITE_API_URL}/api/suggestions?q=${value}`
          );
          console.log("Suggestions:", res.data);
          setSuggestions(res.data);
        } catch (err) {
          console.error("Suggestion error:", err);
        }
      }, 300),
    []
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    if (value.length > 1) {
      fetchSuggestions(value);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearch = async () => {
    if (medicines.length === 0) {
      setError("Please add at least one medicine");
      return;
    }
    setSuggestions([]);

    if (!latitude || !longitude) {
      setError("Location not available. Please enable location access.");
      return;
    }

    setLoading(true);
    setError("");
    setPharmacies([]);

    try {
      let response = null;
      if (medicines.length == 1) {
        response = await axios.post(`${import.meta.env.VITE_API_URL}/api/search-medicine`, {
          medicine: medicines[0],
          latitude: latitude,
          longitude: longitude,
        });
      }else{
        response = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/search-multi`,
          {
            medicines: medicines,
            latitude: latitude,
            longitude: longitude,
          }
        );
      }


      if (response.data.success) {
        setPharmacies(response.data.data);
        setSortBy("distance");
      } else {
        setError(response.data.message || "Failed to fetch pharmacies");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to search pharmacies");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const sortedPharmacies = [...pharmacies].sort((a, b) => {
    if (sortBy === "distance") {
      return a.distance - b.distance;
    } else {
      return b.rating - a.rating;
    }
  });

  return (
    <div className="app">
      <Navbar/>
      <main className="main-content">
        <SearchBar
          value={query}
          medicines={medicines}
          onChange={handleChange}
          onSearch={handleSearch}
          addMedicine={addMedicine}
          removeMedicine={removeMedicine}
          loading={loading}
          locationError={locationError}
          suggestions={suggestions}
          setQuery={setQuery}
          setSuggestions={setSuggestions}
        />
        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">❌</span>
            {error}
          </div>
        )}

        {loading && <Loader />}
        {!loading && pharmacies.length > 0 && (
          <div className="results-section">
            <div className="results-header">
              <h2 className="results-title">
                Found {pharmacies.length} Pharmacies Nearby
              </h2>
              <div className="sort-controls">
                <label htmlFor="sortBy">Sort by:</label>
                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="distance">Distance</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>

            <div className="pharmacy-grid">
              {sortedPharmacies.map((pharmacy, index) => (
                <PharmacyCard
                key={index}
                pharmacy={pharmacy}
                index={index}
                userLat={latitude}
                userLng={longitude}
              />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer/>
    </div>
  );
};

export default Home;
