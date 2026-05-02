import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";
import OwnerNavbar from "../components/OwnerNavbar";
import Footer from "../components/Footer";
import '../styles/OwnerDashboard.css';
import debounce from "lodash.debounce";
const OwnerDashboard = () => {

  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    expiryDate: ""
  });

  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [file, setFile] = useState(null);

  // Fetch owner inventory
  const fetchInventory = async () => {
    try {
      const token = localStorage.getItem("ownerToken");

      const res = await axios.get(
        "http://localhost:5000/api/inventory/owner",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (res.data.success) {
        setMedicines(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Medicine autocomplete
  const searchMedicines = async (query) => {
    if (!query) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/api/medicines/search?q=${query}`
      );

      setSuggestions(res.data.data);
      setShowSuggestions(true);
    } catch (err) {
      console.error(err);
    }
  };

  // Add inventory
  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("ownerToken");
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };
      await axios.post(
        "http://localhost:5000/api/inventory/update",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setForm({
        name: "",
        price: "",
        stock: "",
        expiryDate: ""
      });
      fetchInventory();
    } catch (err) {
      console.error(err);
    }
  };

  // Bulk upload
  const handleBulkUpload = async () => {

    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const token = localStorage.getItem("ownerToken");
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/inventory/bulk-upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Inventory uploaded successfully");

      fetchInventory();

    } catch (err) {
      console.error(err);
    }
  };

  // Low stock
  const lowStock = medicines.filter(m => m.stock < 10);

  // Expiry alerts
  const expirySoon = medicines.filter(m => {

    if (!m.expiryDate) return false;

    const expiry = new Date(m.expiryDate);
    const now = new Date();

    const diff =
      (expiry - now) / (1000 * 60 * 60 * 24);

    return diff < 30;
  });

 return (
    <>
    <OwnerNavbar/>
    <div className="dashboard">
      <h1>Owner Dashboard</h1>

      {/* Add Medicine */}
      <div className="card">
        <h2>Add Medicine</h2>

        <form onSubmit={handleAdd} className="form-grid">
          <div className="form-group">
            <input
              type="text"
              placeholder="Medicine Name"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                searchMedicines(e.target.value);
              }}
            />

            {showSuggestions && suggestions.length > 0 && (
              <ul className="suggestions">
                {suggestions.map((m) => (
                  <li
                    key={m._id}
                    onClick={() => {
                      setForm({ ...form, name: m.name });
                      setShowSuggestions(false);
                    }}
                  >
                    {m.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: e.target.value })
            }
          />

          <input
            type="date"
            value={form.expiryDate}
            onChange={(e) =>
              setForm({ ...form, expiryDate: e.target.value })
            }
          />

          <button type="submit" className="btn-green">
            Add
          </button>
        </form>
      </div>

      {/* Bulk Upload */}
      <div className="card">
        <h2>Bulk Upload Inventory</h2>

        <div className="file-upload">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button
            onClick={handleBulkUpload}
            className="btn-blue"
          >
            Upload CSV
          </button>
        </div>
      </div>

      {/* Alerts */}
      {lowStock.length > 0 && (
        <div className="alert alert-red">
          <h3>Low Stock Alerts</h3>
          <ul>
            {lowStock.map((m) => (
              <li key={m._id}>
                {m.name} — only {m.stock} left
              </li>
            ))}
          </ul>
        </div>
      )}

      {expirySoon.length > 0 && (
        <div className="alert alert-yellow">
          <h3>Expiry Alerts</h3>
          <ul>
            {expirySoon.map((m) => (
              <li key={m._id}>
                {m.name} expires on {m.expiryDate}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Inventory Table */}
      <div className="card">
        <h2>Inventory</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Expiry</th>
              </tr>
            </thead>

            <tbody>
              {medicines.map((m) => (
                <tr key={m._id}>
                  <td>{m.name}</td>
                  <td>₹{m.price}</td>
                  <td>{m.stock}</td>
                  <td>{m.expiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </>
  );
};

export default OwnerDashboard;