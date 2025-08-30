import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/SignIn.css"; // Import external CSS file

function SignIn() {
  // -------------------- State Management --------------------
  const [email, setEmail] = useState(""); // Stores user email input
  const [password, setPassword] = useState(""); // Stores user password input
  const [isSignedIn, setIsSignedIn] = useState(false); // Tracks login status
  const [loading, setLoading] = useState(false); // Handles button loading state
  const navigate = useNavigate();

  // -------------------- Check Sign-in Status --------------------
  const checkSignInStatus = () => {
    const token = sessionStorage.getItem("jwtToken");
    setIsSignedIn(!!token); // true if token exists
  };

  useEffect(() => {
    checkSignInStatus();
  }, []);

  // -------------------- Handle Sign In --------------------
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/users/login", {
        email,
        password,
      });

      // Extract token, email, and userId from response
      const { token, email: userEmail, userId } = res.data;

      // Save user details in session storage
      sessionStorage.setItem("jwtToken", token);
      sessionStorage.setItem("userEmail", userEmail);
      sessionStorage.setItem("userId", userId);

      checkSignInStatus();
      alert(`Signed in as ${userEmail}`);
    } catch (err) {
      // Handle server error / login failure
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data ||
        "Login failed. Please try again.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // -------------------- Handle Sign Out --------------------
  const handleSignOut = () => {
    sessionStorage.clear(); // Clear stored session
    checkSignInStatus();
    setEmail("");
    setPassword("");
    alert("Signed out successfully.");
    navigate("/signin");
  };

  // -------------------- UI Rendering --------------------
  return (
    <div className="signin-container">
      {/* Heading changes dynamically depending on login status */}
      <h1 className="signin-title">
        {isSignedIn
          ? "Don't Leave, Explore your Dream Car !!!"
          : "🔐 Sign In"}
      </h1>

      {/* -------------------- Sign In Form -------------------- */}
      {!isSignedIn ? (
        <form onSubmit={handleSignIn} className="signin-form" autoComplete="off">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="signin-input"
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="signin-input"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className={`signin-button ${loading ? "disabled" : ""}`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      ) : (
        /* -------------------- Signed In State -------------------- */
        <div className="signin-loggedin-box">
          <p>
            You are already signed in as{" "}
            <strong>{sessionStorage.getItem("userEmail")}</strong>.
          </p>
          <div className="signin-loggedin-actions">
            <button onClick={() => navigate("/welcome")} className="signin-button">
              Continue to Welcome
            </button>
            <button
              onClick={handleSignOut}
              className="signin-button signout-button"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SignIn;
