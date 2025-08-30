import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Styles/ConfigurePage.css"; // CSS import

const typeMap = {
  S: "Standard",
  I: "Interior",
  E: "Exterior",
};

function ConfigurePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    modelId,
    userId: stateUserId,
    quantity: stateQuantity,
    minQuantity: stateMinQuantity,
  } = location.state || {};

  const userId = stateUserId || sessionStorage.getItem("userId");
  const [minQuantity] = useState(stateMinQuantity ?? 1);
  const [quantity, setQuantity] = useState(stateQuantity ?? minQuantity ?? 1);

  const [defaultComponents, setDefaultComponents] = useState([]);
  const [alternateMap, setAlternateMap] = useState({});
  const [basePrice, setBasePrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedAlternates, setSelectedAlternates] = useState({});
  const [pendingAlternateSelection, setPendingAlternateSelection] = useState({});
  const [selectedType, setSelectedType] = useState("S");

  useEffect(() => {
    if (!modelId) return;

    fetch(`http://localhost:8080/models/configurable/${modelId}`)
      .then((res) => res.json())
      .then((data) => setDefaultComponents(data))
      .catch((err) => console.error("Error fetching default components:", err));

    fetch(`http://localhost:8080/models/alternate-components/${modelId}`)
      .then((res) => res.json())
      .then((data) => {
        const map = {};
        for (const typeKey in data) {
          const compGroups = data[typeKey];
          for (const compId in compGroups) {
            if (!map[compId]) map[compId] = [];
            map[compId].push(...compGroups[compId]);
          }
        }
        setAlternateMap(map);
      })
      .catch((err) => console.error("Error fetching alternates:", err));

    fetch(`http://localhost:8080/models/price/${modelId}`)
      .then((res) => res.json())
      .then((price) => {
        setBasePrice(price);
        setTotalPrice(price);
        setSelectedAlternates({});
        setPendingAlternateSelection({});
      })
      .catch((err) => console.error("Error fetching base price:", err));
  }, [modelId]);

  const recalcTotalPrice = (newSelectedAlternates) => {
    let newTotal = basePrice;
    for (const [compId, altId] of Object.entries(newSelectedAlternates)) {
      if (!altId) continue;
      const altList = alternateMap[compId] || [];
      const altObj = altList.find((alt) => alt.altId === altId);
      if (altObj) newTotal += altObj.deltaPrice;
    }
    setTotalPrice(newTotal);
  };

  const handlePendingChange = (compId, altId) => {
    setPendingAlternateSelection((prev) => ({
      ...prev,
      [compId]: altId,
    }));
  };

  const handleAddAlternate = (compId) => {
    const altId = pendingAlternateSelection[compId];
    if (!altId) {
      alert("Please select an alternate to add");
      return;
    }
    if (selectedAlternates[compId] === altId) {
      alert("This alternate is already added.");
      return;
    }
    const newSelected = { ...selectedAlternates, [compId]: altId };
    setSelectedAlternates(newSelected);
    recalcTotalPrice(newSelected);
    setPendingAlternateSelection((prev) => ({ ...prev, [compId]: "" }));
  };

  const handleRemoveAlternate = (compId) => {
    if (!(compId in selectedAlternates)) return;
    const newSelected = { ...selectedAlternates };
    delete newSelected[compId];
    setSelectedAlternates(newSelected);
    recalcTotalPrice(newSelected);
  };

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value);
    if (isNaN(val) || val < minQuantity) {
      setQuantity(minQuantity);
    } else {
      setQuantity(val);
    }
  };

  if (!userId) {
    return (
      <div className="error-message">User not logged in. Please login first.</div>
    );
  }

  if (!modelId) {
    return (
      <div className="error-message">No model selected. Please select a model first.</div>
    );
  }

  return (
    <div className="configure-container">{/* main container */}
      <h1 className="configure-heading">Configure Your Car</h1>

      <div className="configure-card">{/* card wrapper */}
        <div className="centered-text">
          <h3 className="subheading">
            Base Price: ₹{basePrice} | Total Price: ₹{totalPrice}
          </h3>

          {/* type filter buttons */}
          <div className="type-button-container">
            {["S", "I", "E"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`type-button ${selectedType === type ? "active" : ""}`}
              >
                {typeMap[type]}
              </button>
            ))}
          </div>
        </div>

        {/* component list */}
        {defaultComponents
          .filter((comp) => comp.compType === selectedType && comp.isConfigurable === "Y")
          .map((comp) => {
            const compId = comp.component.compId.toString();
            const compName = comp.component.compName || `Component #${compId}`;
            const selectedAltId = selectedAlternates[compId];
            const alternatesForComp = alternateMap[compId] || [];
            const pendingAltId = pendingAlternateSelection[compId] || "";
            const selectedAltObj = alternatesForComp.find((alt) => alt.altId === selectedAltId);

            return (
              <div key={comp.configId} className="component-block">
                <div className="component-name">
                  <strong>{compName}</strong>
                </div>

                <div className="alternate-block">
                  {alternatesForComp.length === 0 ? (
                    <p>No alternates</p>
                  ) : (
                    <>
                      <div className="select-container">
                        <select
                          value={pendingAltId}
                          onChange={(e) =>
                            handlePendingChange(
                              compId,
                              e.target.value ? parseInt(e.target.value) : ""
                            )
                          }
                          className="alternate-select"
                        >
                          <option value="">-- Select Alternate --</option>
                          {alternatesForComp.map((alt) => (
                            <option key={alt.altId} value={alt.altId}>
                              {alt.alternateComponent?.compName} | ₹{alt.deltaPrice}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleAddAlternate(compId)}
                          disabled={!pendingAltId}
                          className="add-button"
                        >
                          Add
                        </button>
                      </div>

                      {selectedAltObj && (
                        <div className="selected-alt">
                          <span>
                            Selected: {selectedAltObj.alternateComponent?.compName} | ₹
                            {selectedAltObj.deltaPrice}
                          </span>
                          <button
                            onClick={() => handleRemoveAlternate(compId)}
                            className="remove-button"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {/* footer buttons */}
      <div className="footer-buttons">
        <button
          onClick={async () => {
            try {
              const details = [];

              Object.entries(selectedAlternates).forEach(([compId, altId]) => {
                details.push({
                  compId: parseInt(compId),
                  isAlternate: "Y",
                  selectedAltCompId: altId,
                });
              });

              defaultComponents
                .filter((comp) => comp.isConfigurable === "Y")
                .forEach((comp) => {
                  const cid = comp.component.compId;
                  if (!selectedAlternates[cid]) {
                    details.push({
                      compId: cid,
                      isAlternate: "N",
                      selectedAltCompId: null,
                    });
                  }
                });

              const payload = { modelId, quantity, userId, details };

              const response = await fetch("http://localhost:8080/invoices/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
              });

              if (!response.ok) throw new Error("Failed to create invoice");

              const createdInvoice = await response.json();

              navigate("/invoice", {
                state: {
                  invoice: createdInvoice,
                  modelId,
                  selectedAlternates,
                  totalPrice,
                  basePrice,
                  quantity,
                  userId,
                },
              });
            } catch (err) {
              console.error("Error creating invoice:", err);
              alert("Failed to create invoice. Please try again.");
            }
          }}
          className="confirm-button"
        >
          Confirm Order
        </button>

        <button
          onClick={() => navigate("/configuration", { state: { modelId, userId } })}
          className="cancel-button"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfigurePage;
