import { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css"; // External CSS

// Sidebar Component → Collapsible sidebar with navigation links
const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);

  const menuItems = [
    { label: "🏠 Home", path: "/" },
    { label: "ℹ️ About Us", path: "/about" },
    { label: "📞 Contact Us", path: "/contact" },
    { label: "❓ Help", path: "/help" },
    { label: "📝 Feedback", path: "/feedback" },
    { label: "🔐 Sign In/Out", path: "/signin" },
  ];

  return (
    <>
      {/* Sidebar Panel */}
      <div
        className={`sidebar ${collapsed ? "collapsed" : ""}`}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        {/* Hamburger icon (only visible when collapsed) */}
        {collapsed && (
          <div className="hamburger">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="hamburger-line" />
            ))}
          </div>
        )}

        {/* Menu List */}
        <ul className="menu-list">
          {menuItems.map(({ label, path }) => (
            <li key={path} className="menu-item">
              <Link to={path} className="menu-link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
