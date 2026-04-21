import { useMemo } from "react";
import { Link } from "react-router-dom";

const AccountSettings = () => {
  const account = useMemo(() => ({
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
    name: localStorage.getItem("name")
  }), []);

  const dashboardPathByRole = {
    user: "/user-dashboard",
    vendor: "/vendor-dashboard",
    driver: "/driver-dashboard",
    admin: "/admin-dashboard"
  };

  return (
    <section className="section">
      <div className="section-head">
        <h2>Account Settings</h2>
        <p>Manage your access and account navigation from one place.</p>
      </div>

      <div className="grid two">
        <article className="feature-card">
          <h3>Current Session</h3>
          {account.token ? (
            <>
              <p><strong>Name:</strong> {account.name || "User"}</p>
              <p><strong>Role:</strong> {account.role}</p>
              <p><strong>Status:</strong> Logged In</p>
              {account.role && (
                <Link className="btn" to={dashboardPathByRole[account.role]}>
                  Open My Dashboard
                </Link>
              )}
            </>
          ) : (
            <>
              <p><strong>Status:</strong> Not logged in</p>
              <p>Please login from the Account menu in the top-right corner.</p>
            </>
          )}
        </article>

        <article className="feature-card">
          <h3>Quick Access</h3>
          <ul className="list">
            <li>Customer Login / Register</li>
            <li>Vendor Login / Register</li>
            <li>Driver Login</li>
            <li>Admin Login</li>
          </ul>
          <p className="helper-text">
            All login and registration links are inside the top-right Account section.
          </p>
        </article>
      </div>
    </section>
  );
};

export default AccountSettings;
