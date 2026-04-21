import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await api.get("/user/dashboard");
        setData(res.data.data);
      } catch (error) {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          setMessage("Session expired. Please login again.");
          localStorage.clear();
          setTimeout(() => navigate("/user-login"), 1000);
        } else {
          setMessage("Unable to load dashboard right now. Please try again.");
        }
      }
    };
    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/user-login");
  };

  return (
    <div className="dashboard-wrap">
      <div className="feature-card profile">
        <h2>Customer Panel</h2>
        {data ? (
          <p>
            Welcome <strong>{data.name}</strong> ({data.email})
          </p>
        ) : <p>Loading profile...</p>}
        {message && <p className="message">{message}</p>}
        <button className="btn danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="grid three">
        <article className="feature-card">
          <h3>Service Booking</h3>
          <p>Book cab, transport and holiday services in one workflow.</p>
        </article>
        <article className="feature-card">
          <h3>Live Tracking</h3>
          <p>Track ride or shipment with ETA and status notifications.</p>
        </article>
        <article className="feature-card">
          <h3>Payment & Invoice</h3>
          <p>Secure payment options and auto-generated invoices.</p>
        </article>
      </div>
    </div>
  );
};

export default UserDashboard;
