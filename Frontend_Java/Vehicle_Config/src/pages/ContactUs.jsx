import React, { useState } from "react";
import "../Styles/ContactUs.css";

function ContactUs() {
  // formData state for storing form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // submitted state to show success message after form submit
  const [submitted, setSubmitted] = useState(false);

  // update form data on input change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  return (
    <div className="contact-container">
      {/* Page Heading */}
      <h1 className="contact-title">📬 Contact Us</h1>

      {/* If form submitted → show success message */}
      {submitted ? (
        <div className="success-message">
          <h3>✅ Message Sent!</h3>
          <p>Thanks for reaching out. We'll get back to you shortly.</p>
        </div>
      ) : (
        // Contact Form Section
        <form onSubmit={handleSubmit} className="contact-form">
          {/* Name Input */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />

          {/* Email Input */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />

          {/* Message Textarea */}
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
            className="form-textarea"
          />

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}

export default ContactUs;
