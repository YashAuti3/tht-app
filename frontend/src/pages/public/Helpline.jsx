const Helpline = () => {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Helpline & Safety</h2>
        <p>24x7 support for booking, delay handling, payment and emergency response.</p>
      </div>

      <div className="grid three">
        <article className="feature-card">
          <h3>Emergency</h3>
          <p>SOS support for safety concerns and urgent escalation.</p>
          <p><strong>Hotline:</strong> +91 90000 11111</p>
        </article>
        <article className="feature-card">
          <h3>Booking Support</h3>
          <p>Assistance for booking changes, no-show and cancellation policy.</p>
          <p><strong>Support:</strong> +91 90000 22222</p>
        </article>
        <article className="feature-card">
          <h3>Payment Desk</h3>
          <p>Payment retry help, invoice corrections and refund query desk.</p>
          <p><strong>Desk:</strong> +91 90000 33333</p>
        </article>
      </div>
    </section>
  );
};

export default Helpline;
