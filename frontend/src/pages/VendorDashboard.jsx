import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const VendorDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await api.get("/vendor/dashboard");
        setData(res.data.data);
      } catch (error) {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          setMessage("Session expired. Please login again.");
          localStorage.clear();
          setTimeout(() => navigate("/vendor-login"), 1000);
        } else {
          setMessage("Unable to load dashboard right now. Please try again.");
        }
      }
    };
    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/vendor-login");
  };

  return (
    <div className="dashboard-wrap">
      <div className="feature-card profile">
        <h2>Vendor Panel</h2>
        {data ? (
          <p>
            Welcome <strong>{data.vendor_name}</strong> ({data.email})
          </p>
        ) : <p>Loading profile...</p>}
        {message && <p className="message">{message}</p>}
        <button className="btn danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="grid three">
        <article className="feature-card">
          <h3>Availability Management</h3>
          <p>Manage fleet and driver availability in real time.</p>
        </article>
        <article className="feature-card">
          <h3>Booking Actions</h3>
          <p>Accept or reject booking requests with service updates.</p>
        </article>
        <article className="feature-card">
          <h3>Earnings & Payout</h3>
          <p>Track earnings, completed orders and payout status.</p>
        </article>
      </div>
    </div>
  );
};

export default VendorDashboard;
