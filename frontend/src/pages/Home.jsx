import { Link } from "react-router-dom";

const Home = () => {
  const modules = [
    {
      title: "Cab Services Module",
      href: "/modules/cab",
      sections: [
        {
          title: "Functionality",
          items: [
            "Route Booking (Nagar ⇄ Pune)",
            "Schedule Ride (Date & Time Selection)",
            "Pickup & Drop Location (Pincode आधारित)"
          ]
        },
        {
          title: "Key Features",
          items: [
            "Live GPS Tracking",
            "Driver Details & Verification",
            "Multiple Payment Options",
            "Auto Invoice Generation",
            "Real-time Notifications"
          ]
        },
        {
          title: "Risk Handling",
          items: [
            "Delay → ETA updates",
            "Safety → SOS Emergency Button",
            "No-show → Cancellation Policy"
          ]
        }
      ]
    },
    {
      title: "Transport Services Module",
      href: "/modules/transport",
      sections: [
        {
          title: "Service Types – Courier Services (All India)",
          items: [
            "Parcel Weight & Dimensions",
            "Pickup & Delivery Address",
            "Delivery Scheduling"
          ]
        },
        {
          title: "Service Types – Transport Services",
          items: [
            "Goods Type Selection",
            "Vehicle Allocation (Mini, Truck, etc.)",
            "Distance-based Pricing"
          ]
        },
        {
          title: "Key Features",
          items: [
            "Shipment Tracking",
            "Status Updates (In Transit, Delivered)",
            "Payment Integration",
            "Invoice & Proof of Delivery"
          ]
        }
      ]
    },
    {
      title: "Holiday Plan Module",
      href: "/modules/holiday",
      sections: [
        {
          title: "Plan Strategy",
          items: ["Monthly curated holiday packages (Minimum 3 plans)"]
        },
        {
          title: "Package Details",
          items: [
            "Travel Route (From – To)",
            "Duration",
            "Inclusions (Hotel, Meals, Transport)"
          ]
        },
        {
          title: "Features",
          items: [
            "Visual Package Details",
            "Booking & Invoice",
            "Secure Payment",
            "Customer Reviews (Recommended Add-on)"
          ]
        }
      ]
    }
  ];

  return (
    <section className="section">
      <div className="hero">
        <h2>Complete Travel Ecosystem For Kravi</h2>
        <p>
          One platform for bookings, real-time tracking, payment integration and
          operations management.
        </p>
        <p className="helper-text">
          Use the <strong>Account</strong> section in the top-right corner for login,
          registration and account settings.
        </p>
      </div>

      <div className="grid three">
        {modules.map((module) => (
          <article key={module.title} className="feature-card">
            <h3>{module.title}</h3>
            <div className="module-actions">
              <Link className="btn ghost" to={module.href}>Open Module</Link>
            </div>
            {module.sections.map((section) => (
              <div key={section.title}>
                <p style={{ margin: "0.6rem 0 0.35rem", fontWeight: 700 }}>{section.title}</p>
                <ul className="list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Home;
