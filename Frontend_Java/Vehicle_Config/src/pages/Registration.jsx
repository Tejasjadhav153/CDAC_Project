import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/RegistrationForm.css"; // External CSS file

function RegistrationForm() {
  const navigate = useNavigate();

  // Initial form state
  const initialForm = {
    companyName: "", address1: "", address2: "", city: "", state: "", pin: "",
    tel: "", fax: "", holding: "", authorizedPerson: "", designation: "",
    telAuth: "", cell: "", stNo: "", vatNo: "", pan: "",
    email: "", password: ""
  };

  const [form, setForm] = useState(initialForm);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Reset form fields
  const handleClear = () => {
    setForm(initialForm);
  };

  // Submit form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: check required fields
    const requiredFields = [
      "companyName", "address1", "city", "state", "pin",
      "holding", "authorizedPerson", "designation", "email", "password"
    ];
    for (let field of requiredFields) {
      if (!form[field]) {
        alert("Please fill all mandatory (*) fields.");
        return;
      }
    }

    // Payload to send backend
    const payload = {
      company_name: form.companyName,
      add1: form.address1,
      add2: form.address2,
      city: form.city,
      state: form.state,
      pin: parseInt(form.pin),
      tel: form.tel,
      fax: form.fax,
      auth_name: form.authorizedPerson,
      designation: form.designation,
      auth_tel: form.telAuth,
      cell: form.cell,
      company_st_no: form.stNo,
      company_vat_no: form.vatNo,
      tax_pan: form.pan,
      email: form.email,
      password: form.password
    };

    try {
      const response = await fetch("http://localhost:8080/users/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("Registration failed.");

      const result = await response.json();
      alert(`Registration Successful!`);
      handleClear();
      navigate("/signin");

    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="registration-container">
      {/* Form Card */}
      <div className="registration-card">
        <h1 className="registration-title">Company Registration</h1>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="registration-form">

          {/* Input fields */}
          {[
            { label: "Name of the company *", name: "companyName" },
            { label: "Address Line 1 *", name: "address1" },
            { label: "Address Line 2", name: "address2" },
            { label: "Area / City *", name: "city" },
            { label: "State *", name: "state" },
            { label: "Pin *", name: "pin" },
            { label: "Tel", name: "tel" },
            { label: "Fax", name: "fax" },
            { label: "Name of Authorized Person *", name: "authorizedPerson" },
            { label: "Designation *", name: "designation" },
            { label: "Tel (Authorized)", name: "telAuth" },
            { label: "Cell", name: "cell" },
            { label: "Company's ST No", name: "stNo" },
            { label: "Company VAT Reg. No", name: "vatNo" },
            { label: "I Tax PAN (if needed)", name: "pan" },
          ].map(({ label, name }) => (
            <input
              key={name}
              type="text"
              placeholder={label}
              name={name}
              value={form[name]}
              onChange={handleChange}
              className="form-input"
            />
          ))}

          {/* Dropdown for Holding Type */}
          <select
            name="holding"
            value={form.holding}
            onChange={handleChange}
            required
            className="form-select"
          >
            <option value="">-- Select Holding Type * --</option>
            <option value="Proprietary">Proprietary</option>
            <option value="Pvt_Ltd">Pvt. Ltd</option>
            <option value="Ltd">Ltd</option>
          </select>

          {/* Email Input */}
          <input
            type="email"
            placeholder="Email *"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="form-input"
          />

          {/* Password Input */}
          <input
            type="password"
            placeholder="Password *"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="form-input"
          />

          {/* Buttons Section */}
          <div className="button-group">
            <button type="submit" className="btn-submit">Submit</button>
            <button type="button" onClick={handleClear} className="btn-clear">Clear</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
