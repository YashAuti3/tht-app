import { NavLink, Outlet } from "react-router-dom";

const MainLayout = () => {
  const navItems = [
    { to: "/home", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/booking", label: "Booking" },
    { to: "/tracking", label: "Tracking" },
    { to: "/helpline", label: "Helpline" },
    { to: "/contact", label: "Contact" }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">KT</span>
          <div>
            <h1>Kravi Travel Agency</h1>
            <p>Cab, Transport and Holiday Management</p>
          </div>
        </div>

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
      </header>
      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
