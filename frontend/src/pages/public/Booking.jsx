import { useMemo, useState } from "react";

const Booking = () => {
  const [form, setForm] = useState({
    serviceType: "cab",
    from: "",
    to: "",
    date: "",
    time: "",
    pickupPincode: "",
    dropPincode: "",
    goodsType: "",
    vehicleType: "mini",
    acceptedTerms: false
  });
  const [message, setMessage] = useState("");

  const estimatedPrice = useMemo(() => {
    if (form.serviceType === "cab") return "Rs. 1200 - Rs. 1800";
    if (form.serviceType === "transport") return "Rs. 2500+ (distance based)";
    return "Rs. 6999+ per person";
  }, [form.serviceType]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.acceptedTerms) {
      setMessage("Please accept terms & conditions before booking.");
      return;
    }
    setMessage("Booking request submitted successfully. Our team will confirm shortly.");
  };

  return (
    <section className="section">
      <div className="section-head">
        <h2>Booking</h2>
        <p>Book cab, transport or holiday plans with secure, compliance-ready flow.</p>
      </div>

      <form className="feature-card form wide-form" onSubmit={handleSubmit}>
        <div className="grid two">
          <label>
            Service Type
            <select name="serviceType" value={form.serviceType} onChange={handleChange}>
              <option value="cab">Cab Service</option>
              <option value="transport">Transport Service</option>
              <option value="holiday">Holiday Plan</option>
            </select>
          </label>
          <label>
            Route / From
            <input name="from" value={form.from} onChange={handleChange} placeholder="From location" required />
          </label>
          <label>
            Destination / To
            <input name="to" value={form.to} onChange={handleChange} placeholder="To location" required />
          </label>
          <label>
            Travel Date
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </label>
          <label>
            Time
            <input type="time" name="time" value={form.time} onChange={handleChange} required />
          </label>
          <label>
            Pickup Pincode
            <input name="pickupPincode" value={form.pickupPincode} onChange={handleChange} placeholder="6 digit pincode" />
          </label>
          <label>
            Drop Pincode
            <input name="dropPincode" value={form.dropPincode} onChange={handleChange} placeholder="6 digit pincode" />
          </label>
          <label>
            Goods Type (Transport)
            <input name="goodsType" value={form.goodsType} onChange={handleChange} placeholder="Optional" />
          </label>
          <label>
            Vehicle Type
            <select name="vehicleType" value={form.vehicleType} onChange={handleChange}>
              <option value="mini">Mini</option>
              <option value="pickup">Pickup</option>
              <option value="truck">Truck</option>
            </select>
          </label>
        </div>

        <p className="estimate">Estimated Pricing: {estimatedPrice}</p>

        <label className="terms">
          <input
            type="checkbox"
            name="acceptedTerms"
            checked={form.acceptedTerms}
            onChange={handleChange}
          />
          I accept Terms, Cancellation Policy, Refund Rules and Data Privacy Compliance.
        </label>

        <button className="btn" type="submit">Submit Booking</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  );
};

export default Booking;
