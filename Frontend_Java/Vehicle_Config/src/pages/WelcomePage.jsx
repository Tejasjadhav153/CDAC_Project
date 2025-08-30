import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/WelcomePage.css"; // External CSS import

function WelcomePage() {
  const navigate = useNavigate();

  // ====== State Management ======
  const [token, setToken] = useState(null);
  const [userEmail, setUserEmail] = useState(null);

  const [segments, setSegments] = useState([]);
  const [segId, setSegmentId] = useState("");

  const [manufacturers, setManufacturers] = useState([]);
  const [mfgId, setManufacturerId] = useState("");

  const [models, setModels] = useState([]);
  const [modelId, setModelId] = useState("");

  const [quantity, setQuantity] = useState("");
  const [minQty, setMinQty] = useState(1);

  // ====== Logout Function ======
  const handleLogout = () => {
    sessionStorage.clear();
    alert("Logged out successfully.");
    navigate("/signin");
  };

  // ====== Handle API Auth Errors ======
  const handleAuthErrors = (res) => {
    if (res.status === 401 || res.status === 403) {
      alert("Session expired. Please login again.");
      handleLogout();
      return null;
    }
    return res;
  };

  // ====== On Component Mount: Check Session ======
  useEffect(() => {
    const storedToken = sessionStorage.getItem("jwtToken");
    const storedEmail = sessionStorage.getItem("email");

    if (!storedToken) {
      alert("Session expired or not logged in. Please sign in.");
      navigate("/signin");
    } else {
      setToken(storedToken);
      setUserEmail(storedEmail);
    }
  }, [navigate]);

  // ====== Fetch Segments on Token Load ======
  useEffect(() => {
    if (!token) return;

    const fetchSegments = async () => {
      try {
        const res = await fetch("http://localhost:8080/segments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const authCheckedRes = handleAuthErrors(res);
        if (!authCheckedRes) return;
        const data = await authCheckedRes.json();
        setSegments(data);
      } catch (error) {
        console.error("Failed to fetch segments:", error);
      }
    };
    fetchSegments();
  }, [token]);

  // ====== Fetch Manufacturers when Segment Selected ======
  useEffect(() => {
    if (!segId || !token) {
      setManufacturers([]);
      setManufacturerId("");
      setModels([]);
      setModelId("");
      return;
    }

    fetch(`http://localhost:8080/manufacturers/by-segment/${segId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(handleAuthErrors)
      .then((res) => (res ? res.json() : null))
      .then((data) => setManufacturers(data || []))
      .catch((err) => {
        console.error("Failed to fetch manufacturers:", err);
        setManufacturers([]);
      });
  }, [segId, token]);

  // ====== Fetch Models when Manufacturer Selected ======
  useEffect(() => {
    if (!mfgId || !segId || !token) {
      setModels([]);
      setModelId("");
      return;
    }

    fetch(
      `http://localhost:8080/models/by-segment/${segId}/manufacturer/${mfgId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )
      .then(handleAuthErrors)
      .then((res) => (res ? res.json() : null))
      .then((data) => {
        setModels(data || []);
        setModelId("");
      })
      .catch((err) => {
        console.error("Error fetching models:", err);
        setModels([]);
        setModelId("");
      });
  }, [mfgId, segId, token]);

  // ====== Handle Model Selection and Set Minimum Quantity ======
  const handleModelChange = (e) => {
    const selectedId = e.target.value;
    setModelId(selectedId);

    const selectedModel = models.find(
      (mdl) => String(mdl.modelId) === selectedId
    );
    if (selectedModel) {
      setMinQty(selectedModel.minQty || 1);
      setQuantity(selectedModel.minQty || 1);
    } else {
      setMinQty(1);
      setQuantity("");
    }
  };

  // ====== Handle Quantity Validation ======
  const handleQuantityChange = (e) => {
    const enteredQty = parseInt(e.target.value, 10);
    if (enteredQty >= minQty) {
      setQuantity(enteredQty);
    } else {
      alert(`Quantity cannot be less than minimum required: ${minQty}`);
    }
  };

  // ====== If Not Logged In, Restrict Access ======
  if (!token) {
    return (
      <h2 className="access-denied">Access Denied</h2>
    );
  }

  return (
    <div className="welcome-container">
      <h1 className="welcome-title">Welcome to CarVisionX</h1>

      {/* Form Box for Segment/Manufacturer/Model/Quantity */}
      <div className="form-box">
        {/* Segment Dropdown */}
        <select
          value={segId}
          onChange={(e) => setSegmentId(e.target.value)}
          className="form-input"
        >
          <option value="">-- Select Vehicle Segment --</option>
          {segments.map((seg) => (
            <option key={seg.segId} value={seg.segId}>
              {seg.segName}
            </option>
          ))}
        </select>

        {/* Manufacturer Dropdown */}
        <select
          value={mfgId}
          onChange={(e) => setManufacturerId(e.target.value)}
          disabled={!segId}
          className="form-input"
        >
          <option value="">-- Select Manufacturer --</option>
          {Array.isArray(manufacturers) &&
            manufacturers.map((m) => (
              <option key={m.mfgId} value={m.mfgId}>
                {m.mfgName}
              </option>
            ))}
        </select>

        {/* Model Dropdown */}
        <select
          value={modelId}
          onChange={handleModelChange}
          disabled={!mfgId}
          className="form-input"
        >
          <option value="">-- Select Model --</option>
          {models.map((mdl) => (
            <option key={mdl.modelId} value={mdl.modelId}>
              {mdl.modelName}
            </option>
          ))}
        </select>

        {/* Quantity Input */}
        <input
          type="number"
          value={quantity}
          onChange={handleQuantityChange}
          placeholder={`Min quantity: ${minQty}`}
          className="form-input"
          min={minQty}
        />

        {/* Proceed Button */}
        <button
          onClick={() => {
            if (!segId || !mfgId || !modelId) {
              alert("Please select segment, manufacturer and model.");
              return;
            }
            if (!quantity || quantity < minQty) {
              alert(`Quantity must be at least ${minQty}`);
              return;
            }

            navigate("/configuration", {
              state: { segId, mfgId, modelId, quantity: Number(quantity) },
            });
          }}
          className="form-button"
        >
          Proceed
        </button>
      </div>
    </div>
  );
}

export default WelcomePage;
