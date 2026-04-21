const Tracking = () => {
  const checkpoints = [
    "Booking Confirmed",
    "Driver/Vendor Assigned",
    "In Transit",
    "Near Destination (ETA Updated)",
    "Delivered / Trip Completed"
  ];

  return (
    <section className="section">
      <div className="section-head">
        <h2>Tracking</h2>
        <p>Real-time status visibility for rides, shipments and holiday itinerary execution.</p>
      </div>

      <div className="grid two">
        <article className="feature-card">
          <h3>Live Tracking Features</h3>
          <ul className="list">
            <li>GPS location updates</li>
            <li>Status alerts (In Transit, Delivered)</li>
            <li>ETA notifications for delays</li>
            <li>SOS emergency escalation for safety incidents</li>
          </ul>
        </article>

        <article className="feature-card">
          <h3>Sample Tracking Timeline</h3>
          <ol className="list ordered">
            {checkpoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
};

export default Tracking;
