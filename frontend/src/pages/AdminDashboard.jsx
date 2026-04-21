import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        setData(res.data.data);
      } catch (error) {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          setMessage("Session expired. Please login again.");
          localStorage.clear();
          setTimeout(() => navigate("/admin-login"), 1000);
        } else {
          setMessage("Unable to load dashboard right now. Please try again.");
        }
      }
    };
    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/admin-login");
  };

  return (
    <div className="dashboard-wrap">
      <div className="feature-card profile">
        <h2>Admin Panel</h2>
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
          <h3>Central Operations</h3>
          <p>Monitor bookings and orders across all services.</p>
        </article>
        <article className="feature-card">
          <h3>Vendor Monitoring</h3>
          <p>Onboard vendors, quality checks and compliance controls.</p>
        </article>
        <article className="feature-card">
          <h3>Revenue & Reports</h3>
          <p>Track payments, analytics and profit performance.</p>
        </article>
      </div>
    </div>
  );
};

export default AdminDashboard;
