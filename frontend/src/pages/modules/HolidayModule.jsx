import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { buildInvoiceText, downloadTextFile, formatINR } from "../../utils/invoice";
import { loadJSON, makeId, saveJSON } from "../../utils/storage";

const BOOKING_KEY = "holiday_bookings_v1";
const REVIEW_KEY = "holiday_reviews_v1";

const PACKAGES = [
  {
    id: "pkg_goa_3n4d",
    title: "Goa Escape",
    from: "Pune",
    to: "Goa",
    duration: "3N / 4D",
    pricePerPerson: 10999,
    inclusions: ["Hotel (3-star)", "Breakfast", "Local Transport", "Airport/Station pickup"]
  },
  {
    id: "pkg_kashmir_5n6d",
    title: "Kashmir Bliss",
    from: "Mumbai",
    to: "Srinagar",
    duration: "5N / 6D",
    pricePerPerson: 24999,
    inclusions: ["Hotel (4-star)", "Breakfast + Dinner", "Airport Transfers", "Sightseeing"]
  },
  {
    id: "pkg_kerala_4n5d",
    title: "Kerala Backwaters",
    from: "Pune",
    to: "Kochi",
    duration: "4N / 5D",
    pricePerPerson: 17999,
    inclusions: ["Hotel (3-star)", "Meals", "Houseboat (1 night)", "Transport"]
  }
];

function stars(avg) {
  const full = Math.round(avg);
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}

export default function HolidayModule() {
  const [selectedId, setSelectedId] = useState(PACKAGES[0].id);
  const selected = useMemo(() => PACKAGES.find((p) => p.id === selectedId) || PACKAGES[0], [selectedId]);

  const [bookings, setBookings] = useState(() => loadJSON(BOOKING_KEY, []));
  const [reviews, setReviews] = useState(() => loadJSON(REVIEW_KEY, {}));

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [message, setMessage] = useState("");

  const [reviewName, setReviewName] = useState("");
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");

  const pkgReviews = reviews[selected.id] || [];
  const avgRating = pkgReviews.length
    ? pkgReviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / pkgReviews.length
    : 0;

  const persistBookings = (next) => {
    setBookings(next);
    saveJSON(BOOKING_KEY, next);
  };

  const persistReviews = (next) => {
    setReviews(next);
    saveJSON(REVIEW_KEY, next);
  };

  const total = useMemo(() => {
    const n = Math.max(1, Number(travelers) || 1);
    return n * selected.pricePerPerson;
  }, [travelers, selected.pricePerPerson]);

  const bookNow = (e) => {
    e.preventDefault();
    setMessage("");

    if (!name.trim()) return setMessage("Please enter your name.");
    if (!/^\d{10}$/.test(String(phone).trim())) return setMessage("Please enter a valid 10-digit phone number.");
    if (!travelDate) return setMessage("Please select travel date.");

    const id = makeId("HOL");
    const createdAt = new Date().toISOString();
    const booking = {
      id,
      createdAt,
      packageId: selected.id,
      packageTitle: selected.title,
      route: `${selected.from} → ${selected.to}`,
      duration: selected.duration,
      customer: { name: name.trim(), phone: String(phone).trim() },
      travelDate,
      travelers: Math.max(1, Number(travelers) || 1),
      paymentMethod,
      total
    };

    const next = [booking, ...bookings].slice(0, 30);
    persistBookings(next);
    setMessage(`Booking confirmed. Booking ID: ${id}`);
  };

  const downloadInvoice = (b) => {
    const invoiceNo = makeId("INV-HOL");
    const totalStr = formatINR(b.total);
    const text = buildInvoiceText({
      invoiceNo,
      title: "Holiday Package",
      meta: {
        Booking: b.id,
        Package: b.packageTitle,
        Route: b.route,
        Duration: b.duration,
        "Travel Date": b.travelDate,
        Travelers: String(b.travelers),
        "Payment Method": b.paymentMethod,
        Customer: `${b.customer.name} (${b.customer.phone})`
      },
      lines: [{ label: "Package total", qty: 1, unit: totalStr, amount: totalStr }],
      total: totalStr
    });
    downloadTextFile(`${invoiceNo}.txt`, text);
  };

  const addReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim()) return;
    if (!reviewText.trim()) return;
    const r = {
      id: makeId("REV"),
      at: new Date().toISOString(),
      name: reviewName.trim(),
      rating: Number(rating),
      text: reviewText.trim()
    };
    const next = {
      ...reviews,
      [selected.id]: [r, ...(reviews[selected.id] || [])].slice(0, 25)
    };
    persistReviews(next);
    setReviewName("");
    setRating("5");
    setReviewText("");
  };

  return (
    <section className="section">
      <div className="hero">
        <h2>Holiday Plan Module</h2>
        <p>Monthly curated packages (min 3) with visual details, booking + invoice, secure payment (demo) and reviews.</p>
        <div className="module-actions">
          <Link className="btn ghost" to="/home">Back to Home</Link>
        </div>
      </div>

      <div className="grid two">
        <article className="feature-card">
          <h3>Packages</h3>
          <div className="grid three">
            {PACKAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`pkg ${p.id === selectedId ? "active" : ""}`}
                onClick={() => setSelectedId(p.id)}
              >
                <strong>{p.title}</strong>
                <span className="helper-text">{p.from} → {p.to}</span>
                <span className="helper-text">{p.duration}</span>
                <span className="helper-text">{formatINR(p.pricePerPerson)} / person</span>
              </button>
            ))}
          </div>

          <div style={{ marginTop: "1rem" }}>
            <h3 style={{ margin: "0.5rem 0" }}>Package Details</h3>
            <ul className="list">
              <li><strong>Travel Route:</strong> {selected.from} → {selected.to}</li>
              <li><strong>Duration:</strong> {selected.duration}</li>
              <li><strong>Inclusions:</strong> {selected.inclusions.join(", ")}</li>
            </ul>
            <p className="helper-text" style={{ marginTop: "0.6rem" }}>
              {pkgReviews.length ? (
                <>
                  <strong>{stars(avgRating)}</strong> ({avgRating.toFixed(1)}/5 from {pkgReviews.length} reviews)
                </>
              ) : (
                "No reviews yet. Be the first to review."
              )}
            </p>
          </div>
        </article>

        <article className="feature-card">
          <h3>Book & Pay</h3>
          {message ? <p className="message">{message}</p> : null}
          <form className="form" onSubmit={bookNow}>
            <label>
              Your Name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
            </label>
            <label>
              Phone
              <input inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit number" />
            </label>

            <div className="grid two">
              <label>
                Travel Date
                <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} />
              </label>
              <label>
                Travelers
                <input inputMode="numeric" value={travelers} onChange={(e) => setTravelers(e.target.value)} />
              </label>
            </div>

            <label>
              Payment Method
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="NetBanking">NetBanking</option>
              </select>
            </label>

            <div className="mini-card">
              <p className="mini-title">Total</p>
              <p className="mini-value">{formatINR(total)}</p>
              <p className="helper-text">Includes all listed inclusions (demo pricing).</p>
            </div>

            <button className="btn" type="submit">Confirm Booking</button>
          </form>

          <div style={{ marginTop: "1rem" }}>
            <h3 style={{ margin: "0.5rem 0" }}>Your Recent Bookings</h3>
            {bookings.length === 0 ? (
              <p className="helper-text">No bookings yet.</p>
            ) : (
              <ul className="list">
                {bookings.slice(0, 5).map((b) => (
                  <li key={b.id}>
                    <strong>{b.packageTitle}</strong> — {b.travelDate} — {formatINR(b.total)}{" "}
                    <button type="button" className="linklike" onClick={() => downloadInvoice(b)}>Invoice</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </div>

      <article className="feature-card">
        <h3>Customer Reviews</h3>
        <div className="grid two">
          <form className="form" onSubmit={addReview}>
            <label>
              Your Name
              <input value={reviewName} onChange={(e) => setReviewName(e.target.value)} />
            </label>
            <label>
              Rating
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">5</option>
                <option value="4">4</option>
                <option value="3">3</option>
                <option value="2">2</option>
                <option value="1">1</option>
              </select>
            </label>
            <label>
              Review
              <input value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Write your experience" />
            </label>
            <button className="btn secondary" type="submit">Add Review</button>
          </form>

          <div>
            {pkgReviews.length === 0 ? (
              <p className="helper-text">No reviews yet for this package.</p>
            ) : (
              <ul className="list">
                {pkgReviews.slice(0, 8).map((r) => (
                  <li key={r.id}>
                    <strong>{r.name}</strong> — {stars(r.rating)}<br />
                    <span className="helper-text">{r.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
