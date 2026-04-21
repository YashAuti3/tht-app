import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const VendorRegister = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ vendor_name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await api.post("/vendor/register", form);
      setMessage(res.data.message);
      setTimeout(() => navigate("/vendor-login"), 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="container">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Vendor Register</h2>
        <input name="vendor_name" placeholder="Vendor Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button className="btn" type="submit">Create Vendor Account</button>
        {message && <p className="message">{message}</p>}
        <p>Already have an account? <Link to="/vendor-login">Login</Link></p>
      </form>
    </div>
  );
};

export default VendorRegister;
