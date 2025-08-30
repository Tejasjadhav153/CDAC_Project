import { Link } from "react-router-dom";
import "../Styles/Help.css"; // External CSS file import

function Help() {
  return (
    // Outer wrapper for full page layout
    <div className="help-container">
      {/* Page title */}
      <h1 className="help-title">❓ Help Center</h1>

      {/* Card-style box for help content */}
      <div className="help-card">
        {/* Intro message */}
        <p className="help-intro">Welcome! Here are some common topics:</p>

        {/* List of FAQs / topics */}
        <ul className="help-list">
          <li>🔧 How to use the site</li>
          <li>🔐 Account setup and login issues</li>
          <li>📦 Product or service inquiries</li>
          <li>📨 Contact support for unresolved issues</li>
        </ul>

        {/* Contact Us link */}
        <p className="help-more">
          Need more help? Visit our{" "}
          <Link to="/contact" className="help-link">
            Contact Us
          </Link>{" "}
          page.
        </p>
      </div>
    </div>
  );
}

export default Help;
