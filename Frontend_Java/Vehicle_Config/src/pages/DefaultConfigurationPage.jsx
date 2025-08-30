import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Styles/DefaultConfigurationPage.css"; // importing external css

function DefaultConfigurationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { modelId, quantity } = location.state || {};

  const [modelInfo, setModelInfo] = useState(null);

  // --- Fetch model info when component loads ---
  useEffect(() => {
    if (!modelId) return;

    fetch(`http://localhost:8080/models/default/${modelId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setModelInfo(data);
      })
      .catch((err) => {
        console.error("Failed to fetch default configuration:", err);
        setModelInfo(null);
      });
  }, [modelId]);

  // --- Confirm order and create invoice ---
  const handleConfirm = async () => {
    if (!modelInfo) return;

    try {
      const userId = sessionStorage.getItem("userId");
      if (!userId) {
        alert("User not logged in.");
        return;
      }

      const quantityToUse = quantity ?? modelInfo.minQty;

      const details = modelInfo.defaultComponents.map((comp) => ({
        compId: comp.component.compId,
        isAlternate: "N",
      }));

      const payload = {
        modelId: modelInfo.modelId,
        quantity: quantityToUse,
        userId: parseInt(userId),
        details: details,
      };

      const response = await fetch("http://localhost:8080/invoices/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to create invoice");

      const invoiceData = await response.json();

      // Navigate to invoice page with details
      navigate("/invoice", {
        state: {
          invoice: invoiceData,
          modelId: modelInfo.modelId,
          modelName: modelInfo.modelName,
          totalPrice: modelInfo.price * quantityToUse,
          basePrice: modelInfo.price,
          quantity: quantityToUse,
          userId: userId,
          defaultComponents: modelInfo.defaultComponents,
        },
      });
    } catch (error) {
      console.error("Invoice creation failed:", error);
      alert("Failed to create invoice.");
    }
  };

  // --- Navigate to configure page ---
  const handleConfigure = () =>
    navigate("/configure", {
      state: {
        modelId: modelInfo.modelId,
        quantity: quantity ?? modelInfo.minQty,
      },
    });

  // --- Modify selection (back to welcome page) ---
  const handleModify = () => navigate("/welcome");

  return (
    <div className="container">
      {/* Page heading */}
      <h1 className="heading">Default Configuration</h1>

      {/* Card wrapper for model info */}
      <div className="card">
        {/* Image section */}
        {modelInfo && modelInfo.imagePath && (
          <img
            src={`http://localhost:8080${modelInfo.imagePath}`}
            alt={modelInfo.modelName}
            className="model-image"
          />
        )}

        {/* Model details */}
        {modelInfo ? (
          <>
            <div className="model-details">
              <div><strong>Segment:</strong> {modelInfo.segment?.segName}</div>
              <div><strong>Manufacturer:</strong> {modelInfo.manufacturer?.mfgName}</div>
              <div><strong>Model:</strong> {modelInfo.modelName}</div>
              <div><strong>Quantity:</strong> {quantity ?? modelInfo.minQty}</div>
              <div><strong>Price per Unit:</strong> ₹{modelInfo.price}</div>
              <div><strong>Total Price:</strong> ₹{(quantity ?? modelInfo.minQty) * modelInfo.price}</div>

              <hr />

              {/* Components Table */}
              <h3>Default Components</h3>
              {modelInfo.defaultComponents?.length > 0 ? (
                <table className="comp-table">
                  <thead>
                    <tr>
                      <th>Component Name</th>
                      <th>Component Type</th>
                      <th>Is Configurable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelInfo.defaultComponents.map((comp) => (
                      <tr key={comp.configId}>
                        <td>{comp.component?.compName || "Unknown"}</td>
                        <td>
                          {{
                            C: "Core",
                            S: "Standard",
                            I: "Interior",
                            E: "Exterior",
                          }[comp.compType] || comp.compType}
                        </td>
                        <td>
                          {{
                            Y: "Yes",
                            N: "No",
                          }[comp.isConfigurable] || comp.isConfigurable}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No default components found for this model.</p>
              )}
            </div>
          </>
        ) : (
          <p className="loading">Loading or no data found.</p>
        )}

        {/* Action buttons */}
        <div className="button-container">
          <button onClick={handleConfirm} className="btn">Confirm Order</button>
          <button onClick={handleConfigure} className="btn">Configure</button>
          <button onClick={handleModify} className="btn">Modify Selection</button>
        </div>
      </div>
    </div>
  );
}

export default DefaultConfigurationPage;
