import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css"; // Importing external CSS

// Header Component → Top navigation bar with company name, nav buttons, and user info
function Header() {
  const navigate = useNavigate();
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // Function to check sessionStorage and update state
  const syncSession = () => {
    const token = sessionStorage.getItem("jwtToken");
    const email = sessionStorage.getItem("userEmail");
    setIsSignedIn(!!token);
    setUserEmail(email || "");
  };

  useEffect(() => {
    syncSession();

    // Listen for storage changes from other tabs
    window.addEventListener("storage", syncSession);

    // Polling every 1 second to catch same-tab changes
    const interval = setInterval(syncSession, 1000);

    return () => {
      window.removeEventListener("storage", syncSession);
      clearInterval(interval);
    };
  }, []);

  // Navigation paths mapping
  const pathMap = {
    Home: "/",
    "About Us": "/about",
    "Contact Us": "/contact",
    Registration: "/register",
    ...(isSignedIn ? { "Sign Out": "/signin" } : { "Sign In": "/signin" }),
  };

  return (
    <header className="header">
      {/* Company Name */}
      <h1 className="logo">CarVisionX</h1>

      {/* Navigation Buttons */}
      <div className="nav-buttons">
        {Object.keys(pathMap).map((label) => (
          <button
            key={label}
            onClick={() => navigate(pathMap[label])}
            className="nav-btn"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Welcome Message (only visible when signed in) */}
      {isSignedIn && userEmail && (
        <div className="welcome-message">
          👋 Welcome, <strong>{userEmail}</strong>
        </div>
      )}
    </header>
  );
}

export default Header;
