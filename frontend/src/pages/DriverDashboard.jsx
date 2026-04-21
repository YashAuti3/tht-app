import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const DriverDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await api.get("/driver/dashboard");
        setData(res.data.data);
      } catch (error) {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          setMessage("Session expired. Please login again.");
          localStorage.clear();
          setTimeout(() => navigate("/driver-login"), 1000);
        } else {
          setMessage("Unable to load dashboard right now. Please try again.");
        }
      }
    };
    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/driver-login");
  };

  return (
    <div className="dashboard-wrap">
      <div className="feature-card profile">
        <h2>Driver Panel</h2>
        {data ? (
          <>
            <p><strong>{data.driver_name}</strong> ({data.email})</p>
            <p>Vendor: {data.vendor_name || "N/A"}</p>
          </>
        ) : <p>Loading profile...</p>}
        {message && <p className="message">{message}</p>}
        <button className="btn danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="grid three">
        <article className="feature-card">
          <h3>Assigned Trips</h3>
          <p>View active bookings and daily trip plan.</p>
        </article>
        <article className="feature-card">
          <h3>Live Status Update</h3>
          <p>Update start, in-transit and completion statuses.</p>
        </article>
        <article className="feature-card">
          <h3>Safety & Support</h3>
          <p>SOS and helpline support integrated for incidents.</p>
        </article>
      </div>
    </div>
  );
};

export default DriverDashboard;
