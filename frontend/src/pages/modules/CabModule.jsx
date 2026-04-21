import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadJSON, saveJSON } from "../../utils/storage";

const CAB_AVAILABILITY_KEY = "vendor_cab_availability_v1";
const CAB_RIDES_KEY = "vendor_cab_rides_v1";

const VEHICLES = [
  { id: "swift_dzire", label: "Swift Dzire", reg: "MH-12-AB-2345", type: "Sedan" },
  { id: "ertiga", label: "Ertiga", reg: "MH-14-CD-7788", type: "MUV" },
  { id: "innova", label: "Innova", reg: "MH-15-EF-1122", type: "SUV" },
  { id: "tempo_traveller", label: "Tempo Traveller", reg: "MH-16-GH-9981", type: "Traveller" }
];

const STATUS_OPTIONS = [
  "Pending",
  "Accepted",
  "Started",
  "In Process",
  "Completed"
];

const DEFAULT_AVAILABILITY = VEHICLES.reduce((acc, vehicle) => {
  acc[vehicle.id] = true;
  return acc;
}, {});

const DEFAULT_BOOKINGS = [
  {
    id: "RIDE-1001",
    customerName: "Rohan Patil",
    customerPhone: "+91 98XXXXXX21",
    customerLocation: "Pune Railway Station",
    from: "Pune Railway Station",
    to: "Magarpatta City",
    status: "Pending",
    assignedDriver: {
      name: "Amit Jadhav",
      phone: "+91 98XXXXXX12",
      location: "Near Shivaji Nagar",
      car: "Swift Dzire (MH-12-AB-2345)"
    },
    driverVerified: false,
    customerVerified: false
  },
  {
    id: "RIDE-1002",
    customerName: "Sneha Kulkarni",
    customerPhone: "+91 97XXXXXX56",
    customerLocation: "Nashik Phata, Pune",
    from: "Nashik Phata",
    to: "Hinjewadi Phase 1",
    status: "Accepted",
    assignedDriver: {
      name: "Priya Shinde",
      phone: "+91 99XXXXXX44",
      location: "Dapodi Chowk",
      car: "Innova (MH-15-EF-1122)"
    },
    driverVerified: true,
    customerVerified: false
  },
  {
    id: "RIDE-1003",
    customerName: "Aditya Shinde",
    customerPhone: "+91 96XXXXXX14",
    customerLocation: "Aundh IT Park",
    from: "Aundh",
    to: "Pune Airport",
    status: "In Process",
    assignedDriver: {
      name: "Sagar Pawar",
      phone: "+91 97XXXXXX90",
      location: "University Circle",
      car: "Ertiga (MH-14-CD-7788)"
    },
    driverVerified: true,
    customerVerified: true
  }
];

export default function CabModule() {
  const [availability, setAvailability] = useState(() =>
    loadJSON(CAB_AVAILABILITY_KEY, DEFAULT_AVAILABILITY)
  );
  const [bookings, setBookings] = useState(() => loadJSON(CAB_RIDES_KEY, DEFAULT_BOOKINGS));

  const availableCount = useMemo(
    () => Object.values(availability).filter(Boolean).length,
    [availability]
  );

  const updateAvailability = (vehicleId, isAvailable) => {
    const next = { ...availability, [vehicleId]: isAvailable };
    setAvailability(next);
    saveJSON(CAB_AVAILABILITY_KEY, next);
  };

  const updateBooking = (rideId, updates) => {
    const next = bookings.map((ride) => (ride.id === rideId ? { ...ride, ...updates } : ride));
    setBookings(next);
    saveJSON(CAB_RIDES_KEY, next);
  };

  return (
    <section className="section">
      <div className="hero">
        <h2>Vendor Cab Home</h2>
        <p>
          Manage vehicle availability and live ride bookings in one place. Update ride
          status with driver and customer verification.
        </p>
        <div className="module-actions">
          <Link className="btn ghost" to="/home">Back to Vendor Home</Link>
        </div>
      </div>

      <article className="feature-card">
        <h3>Availability Status</h3>
        <p className="helper-text">
          Select which vehicles are currently available for new rides.
        </p>
        <p className="mini-title">
          Available vehicles: <strong>{availableCount}</strong> / {VEHICLES.length}
        </p>
        <div className="availability-grid">
          {VEHICLES.map((vehicle) => (
            <label key={vehicle.id} className="availability-item">
              <input
                type="checkbox"
                checked={Boolean(availability[vehicle.id])}
                onChange={(e) => updateAvailability(vehicle.id, e.target.checked)}
              />
              <span>
                <strong>{vehicle.label}</strong> ({vehicle.type}) - {vehicle.reg}
              </span>
            </label>
          ))}
        </div>
      </article>

      <article className="feature-card">
        <h3>Ride Bookings</h3>
        <p className="helper-text">
          Cards are horizontal and include customer, route, driver assignment, location and status update.
        </p>

        <div className="ride-cards-row">
          {bookings.map((ride) => (
            <article key={ride.id} className="ride-card">
              <p className="mini-title">Ride ID</p>
              <p className="mini-value">{ride.id}</p>

              <p><strong>Customer:</strong> {ride.customerName}</p>
              <p><strong>Contact:</strong> {ride.customerPhone}</p>
              <p>
                <strong>Customer location:</strong>{" "}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ride.customerLocation)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {ride.customerLocation}
                </a>
              </p>

              <p><strong>From:</strong> {ride.from}</p>
              <p><strong>To:</strong> {ride.to}</p>

              <div className="mini-card">
                <p className="mini-title">Assigned Driver</p>
                <p><strong>{ride.assignedDriver.name}</strong> ({ride.assignedDriver.phone})</p>
                <p>Car: {ride.assignedDriver.car}</p>
                <p>
                  Driver location:{" "}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ride.assignedDriver.location)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ride.assignedDriver.location}
                  </a>
                </p>
              </div>

              <label>
                Status of Ride
                <select
                  value={ride.status}
                  onChange={(e) => updateBooking(ride.id, { status: e.target.value })}
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <div className="verification-row">
                <label className="availability-item">
                  <input
                    type="checkbox"
                    checked={ride.driverVerified}
                    onChange={(e) => updateBooking(ride.id, { driverVerified: e.target.checked })}
                  />
                  <span>Driver verification</span>
                </label>

                <label className="availability-item">
                  <input
                    type="checkbox"
                    checked={ride.customerVerified}
                    onChange={(e) => updateBooking(ride.id, { customerVerified: e.target.checked })}
                  />
                  <span>Customer verification</span>
                </label>
              </div>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}
