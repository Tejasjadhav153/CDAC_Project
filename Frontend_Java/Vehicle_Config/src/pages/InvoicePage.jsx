import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Styles/InvoicePage.css"; // Importing external CSS

function InvoicePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { invoice, invoiceId } = location.state || {};
  const id = invoiceId || invoice?.invId;

  // Local state for invoice header + details
  const [invoiceData, setInvoiceData] = useState(invoice || null);
  const [details, setDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch invoice header & details on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id && !invoiceData) {
          const headerRes = await fetch(`http://localhost:8080/invoices/${id}`);
          if (!headerRes.ok) throw new Error("Failed to fetch invoice header");
          const headerData = await headerRes.json();
          setInvoiceData(headerData);
        }

        if (id) {
          const detailRes = await fetch(`http://localhost:8080/invoice-details/by-invoice/${id}`);
          if (!detailRes.ok) throw new Error("Failed to fetch invoice details");
          const detailData = await detailRes.json();
          setDetails(detailData);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Handle sending invoice via email
  const handleEmailSend = () => {
    if (!invoiceData || details.length === 0) {
      alert("Invoice data or details missing.");
      return;
    }

    // Extract modelId and userId from invoice data
    const modelId = invoiceData.modelId || (invoiceData.model && invoiceData.model.modelId) || 0;
    const userId = invoiceData.userId || 0;

    fetch(`http://localhost:8080/invoice-details/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        invoiceHeader: invoiceData,
        invoiceDetails: details, // backend expects this
        modelId,
        userId,
        quantity: invoiceData.quantity || 1,
        details: [], // optional field
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Email sending failed");
        return res.text();
      })
      .then((msg) => alert(msg))
      .catch((err) => {
        console.error("Error:", err);
        alert("Error sending invoice email.");
      });
  };

  // Conditional rendering for loading, error, or no ID
  if (!id) return <div>Error: Invoice ID not found.</div>;
  if (loading) return <div>Loading invoice...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="page">
      {/* Invoice heading */}
      <h1 className="invoice-heading">Invoice</h1>

      {/* Invoice card with details */}
      <div id="invoice-content" className="invoice-card">
        <p><strong>Customer:</strong> {invoiceData.custDetails}</p>
        <p><strong>Date:</strong> {new Date(invoiceData.invDate).toLocaleString()}</p>
        <p><strong>Quantity:</strong> {invoiceData.quantity}</p>

        {/* List of invoice components */}
        <ul>
          {details.length === 0 ? (
            <li>No components found in invoice.</li>
          ) : (
            details.map((item) => (
              <li key={item.invDtlId}>
                {item.component?.compName ?? "Unknown Component"}
                {item.isAlternate === "Y" ? " (Alternate)" : ""}
              </li>
            ))
          )}
        </ul>

        <hr />
        <p>Subtotal: ₹{invoiceData.finalAmount?.toLocaleString()}</p>
        <p>GST: ₹{invoiceData.tax?.toLocaleString()}</p>
        <h3>Total: ₹{invoiceData.totalAmount?.toLocaleString()}</h3>
      </div>

      {/* Action buttons */}
      <div className="button-container">
        <button onClick={() => navigate("/configure")} className="btn cancel">
          Cancel
        </button>
        <button onClick={handleEmailSend} className="btn confirm">
          Confirm
        </button>
        <button onClick={() => window.print()} className="btn print">
          Print
        </button>
      </div>
    </div>
  );
}

export default InvoicePage;
