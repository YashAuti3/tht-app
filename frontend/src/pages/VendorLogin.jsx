import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const VendorLogin = () => {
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
      const res = await api.post("/vendor/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "vendor");
      localStorage.setItem("name", res.data.vendor.vendor_name);
      navigate("/vendor-dashboard");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="container">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Vendor Login</h2>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button className="btn" type="submit">Login</button>
        {message && <p className="message">{message}</p>}
        <p>No account yet? <Link to="/vendor-register">Register</Link></p>
        <p><Link to="/driver-login">Login as Driver</Link></p>
        <p><Link to="/admin-login">Login as Admin</Link></p>
        <p><Link to="/user-login">Login as User</Link></p>
      </form>
    </div>
  );
};

export default VendorLogin;
