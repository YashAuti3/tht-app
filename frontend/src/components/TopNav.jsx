import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const TopNav = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { to: "/home", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/booking", label: "Booking" },
    { to: "/tracking", label: "Tracking" },
    { to: "/helpline", label: "Helpline" },
    { to: "/contact", label: "Contact" }
  ];
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const dashboardPathByRole = {
    user: "/user-dashboard",
    vendor: "/vendor-dashboard",
    driver: "/driver-dashboard",
    admin: "/admin-dashboard"
  };

  const handleLogout = () => {
    localStorage.clear();
    setMenuOpen(false);
    navigate("/home");
  };

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">KT</span>
        <div>
          <h1>Kravi Travel Agency</h1>
          <p>Cab, Transport and Holiday Management</p>
        </div>
      </div>
      <div className="topbar-right">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>
        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="account-menu">
          <button className="account-trigger" onClick={() => setMenuOpen((prev) => !prev)} type="button">
            Account
          </button>

          {menuOpen && (
            <div className="account-dropdown">
              {token ? (
                <>
                  <p className="account-name">{name || "Logged in user"}</p>
                  <p className="account-role">Role: {role}</p>
                  <Link to="/account-settings" onClick={() => setMenuOpen(false)}>Account Settings</Link>
                  {role && (
                    <Link to={dashboardPathByRole[role]} onClick={() => setMenuOpen(false)}>
                      Open Dashboard
                    </Link>
                  )}
                  <button type="button" className="menu-danger" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                  <Link to="/account-settings" onClick={() => setMenuOpen(false)}>Account Settings</Link>
                  <Link to="/user-login" onClick={() => setMenuOpen(false)}>Customer Login</Link>
                  <Link to="/vendor-login" onClick={() => setMenuOpen(false)}>Vendor Login</Link>
                  <Link to="/driver-login" onClick={() => setMenuOpen(false)}>Driver Login</Link>
                  <Link to="/admin-login" onClick={() => setMenuOpen(false)}>Admin Login</Link>
                  <Link to="/user-register" onClick={() => setMenuOpen(false)}>Customer Register</Link>
                  <Link to="/vendor-register" onClick={() => setMenuOpen(false)}>Vendor Register</Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
