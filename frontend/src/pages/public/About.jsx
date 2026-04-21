const About = () => {
  return (
    <section className="section">
      <div className="section-head">
        <h2>About Kravi Travel Agency Management System</h2>
        <p>
          A unified platform for cab services, transport logistics and holiday planning with
          safety, transparency and operational efficiency at the core.
        </p>
      </div>

      <div className="grid two">
        <article className="feature-card">
          <h3>Objectives</h3>
          <ul className="list">
            <li>Single platform for all travel services</li>
            <li>Real-time tracking with transparency</li>
            <li>Fast and secure booking/payment flow</li>
            <li>Better vendor and operations control</li>
          </ul>
        </article>

        <article className="feature-card">
          <h3>Value Additions</h3>
          <ul className="list">
            <li>Automated notifications (SMS/WhatsApp ready)</li>
            <li>Ratings, reviews and vendor quality system</li>
            <li>Offers/discount management capabilities</li>
            <li>Scalable architecture for multi-city expansion</li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default About;
