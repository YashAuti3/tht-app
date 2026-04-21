import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const DriverLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/driver/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "driver");
      localStorage.setItem("name", res.data.driver.driver_name);
      navigate("/driver-dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="container">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Driver Login</h2>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button className="btn" type="submit">Login</button>
        {message && <p className="message">{message}</p>}
        <p><Link to="/vendor-login">Back to Vendor Login</Link></p>
        <p><Link to="/admin-login">Login as Admin</Link></p>
      </form>
    </div>
  );
};

export default DriverLogin;
