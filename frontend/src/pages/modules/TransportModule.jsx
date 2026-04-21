import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { buildInvoiceText, downloadTextFile, formatINR } from "../../utils/invoice";
import { loadJSON, makeId, saveJSON } from "../../utils/storage";

const STORAGE_KEY = "shipments_v1";

const GOODS_TYPES = ["Documents", "Electronics", "Household", "Furniture", "Industrial", "Other"];
const VEHICLES = [
  { id: "mini", label: "Mini", base: 450, perKm: 18 },
  { id: "pickup", label: "Pickup", base: 750, perKm: 24 },
  { id: "truck", label: "Truck", base: 1200, perKm: 32 }
];

function clamp(n, min, max) {
  const x = Number(n);
  if (!Number.isFinite(x)) return min;
  return Math.min(max, Math.max(min, x));
}

function calcCourierPrice({ weightKg, l, w, h }) {
  const base = 120;
  const chargeableWeight = Math.max(Number(weightKg) || 0, ((Number(l) || 0) * (Number(w) || 0) * (Number(h) || 0)) / 5000);
  const perKg = 55;
  return Math.round(base + chargeableWeight * perKg);
}

function calcTransportPrice({ vehicleId, distanceKm }) {
  const v = VEHICLES.find((x) => x.id === vehicleId) || VEHICLES[0];
  const km = clamp(distanceKm, 1, 2500);
  return Math.round(v.base + km * v.perKm);
}

function nextStatus(curr) {
  const flow = ["Created", "Picked Up", "In Transit", "Out for Delivery", "Delivered"];
  const idx = Math.max(0, flow.indexOf(curr));
  return flow[Math.min(flow.length - 1, idx + 1)];
}

export default function TransportModule() {
  const [mode, setMode] = useState("courier"); // courier | transport
  const [message, setMessage] = useState("");

  // courier
  const [weightKg, setWeightKg] = useState("");
  const [dimL, setDimL] = useState("");
  const [dimW, setDimW] = useState("");
  const [dimH, setDimH] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  // transport
  const [goodsType, setGoodsType] = useState(GOODS_TYPES[0]);
  const [vehicleId, setVehicleId] = useState(VEHICLES[0].id);
  const [distanceKm, setDistanceKm] = useState("50");

  const [shipments, setShipments] = useState(() => loadJSON(STORAGE_KEY, []));
  const [trackId, setTrackId] = useState("");

  const quote = useMemo(() => {
    if (mode === "courier") {
      return calcCourierPrice({ weightKg, l: dimL, w: dimW, h: dimH });
    }
    return calcTransportPrice({ vehicleId, distanceKm });
  }, [mode, weightKg, dimL, dimW, dimH, vehicleId, distanceKm]);

  const persist = (next) => {
    setShipments(next);
    saveJSON(STORAGE_KEY, next);
  };

  const createShipment = (e) => {
    e.preventDefault();
    setMessage("");

    if (!pickupAddress.trim() || !deliveryAddress.trim()) {
      setMessage("Please enter Pickup & Delivery address.");
      return;
    }
    if (!deliveryDate) {
      setMessage("Please select delivery scheduling date.");
      return;
    }
    if (mode === "courier" && !(Number(weightKg) > 0)) {
      setMessage("Please enter parcel weight.");
      return;
    }
    if (mode === "transport" && !(Number(distanceKm) > 0)) {
      setMessage("Please enter distance in KM.");
      return;
    }

    const id = makeId(mode === "courier" ? "CR" : "TR");
    const now = new Date().toISOString();
    const shipment = {
      id,
      createdAt: now,
      mode,
      paymentMethod,
      pickupAddress: pickupAddress.trim(),
      deliveryAddress: deliveryAddress.trim(),
      deliveryDate,
      quote,
      courier: mode === "courier" ? { weightKg: Number(weightKg), dims: { l: dimL, w: dimW, h: dimH } } : null,
      transport: mode === "transport" ? { goodsType, vehicleId, distanceKm: Number(distanceKm) } : null,
      tracking: { status: "Created", events: [{ at: now, label: "Created" }] },
      podFileName: ""
    };

    const next = [shipment, ...shipments].slice(0, 50);
    persist(next);
    setTrackId(id);
    setMessage(`Shipment created. Tracking ID: ${id}`);
  };

  const tracked = shipments.find((s) => s.id === trackId) || null;

  const advanceStatus = () => {
    if (!tracked) return;
    const at = new Date().toISOString();
    const nextLabel = nextStatus(tracked.tracking?.status || "Created");
    const next = shipments.map((s) => {
      if (s.id !== tracked.id) return s;
      return {
        ...s,
        tracking: {
          status: nextLabel,
          events: [{ at, label: nextLabel }, ...(s.tracking?.events || [])]
        }
      };
    });
    persist(next);
  };

  const downloadInvoice = () => {
    if (!tracked) return;
    const invoiceNo = makeId("INV-TRN");
    const total = formatINR(tracked.quote);
    const meta = {
      "Tracking ID": tracked.id,
      "Service Type": tracked.mode === "courier" ? "Courier (All India)" : "Transport",
      "Pickup Address": tracked.pickupAddress,
      "Delivery Address": tracked.deliveryAddress,
      "Scheduled Date": tracked.deliveryDate,
      "Payment Method": tracked.paymentMethod
    };
    if (tracked.mode === "courier") {
      meta["Parcel Weight (kg)"] = String(tracked.courier?.weightKg ?? "");
      const d = tracked.courier?.dims || {};
      meta["Dimensions (L×W×H)"] = `${d.l || ""}×${d.w || ""}×${d.h || ""}`;
    } else {
      meta["Goods Type"] = tracked.transport?.goodsType || "";
      meta["Vehicle"] = (VEHICLES.find((v) => v.id === tracked.transport?.vehicleId) || VEHICLES[0]).label;
      meta["Distance (km)"] = String(tracked.transport?.distanceKm ?? "");
    }

    const text = buildInvoiceText({
      invoiceNo,
      title: "Transport / Courier Service",
      meta,
      lines: [{ label: "Service charge", qty: 1, unit: total, amount: total }],
      total
    });
    downloadTextFile(`${invoiceNo}.txt`, text);
  };

  const onPOD = (e) => {
    const f = e.target.files?.[0];
    if (!tracked) return;
    const name = f ? f.name : "";
    const next = shipments.map((s) => (s.id === tracked.id ? { ...s, podFileName: name } : s));
    persist(next);
  };

  return (
    <section className="section">
      <div className="hero">
        <h2>Transport Services Module</h2>
        <p>Courier + goods transport with pricing quote, shipment tracking, status updates, payment and invoice/POD (demo).</p>
        <div className="module-actions">
          <Link className="btn ghost" to="/home">Back to Home</Link>
        </div>
      </div>

      <div className="tabs">
        <button type="button" className={`tab ${mode === "courier" ? "active" : ""}`} onClick={() => setMode("courier")}>
          Courier Services (All India)
        </button>
        <button type="button" className={`tab ${mode === "transport" ? "active" : ""}`} onClick={() => setMode("transport")}>
          Transport Services
        </button>
      </div>

      <div className="grid two">
        <article className="feature-card">
          <h3>Create Shipment</h3>
          {message ? <p className="message">{message}</p> : null}

          <form className="form" onSubmit={createShipment}>
            {mode === "courier" ? (
              <>
                <div className="grid two">
                  <label>
                    Parcel Weight (kg)
                    <input inputMode="decimal" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="e.g. 2.5" />
                  </label>
                  <label>
                    Delivery Scheduling (Date)
                    <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
                  </label>
                </div>
                <div className="grid three">
                  <label>
                    Length (cm)
                    <input inputMode="decimal" value={dimL} onChange={(e) => setDimL(e.target.value)} placeholder="L" />
                  </label>
                  <label>
                    Width (cm)
                    <input inputMode="decimal" value={dimW} onChange={(e) => setDimW(e.target.value)} placeholder="W" />
                  </label>
                  <label>
                    Height (cm)
                    <input inputMode="decimal" value={dimH} onChange={(e) => setDimH(e.target.value)} placeholder="H" />
                  </label>
                </div>
              </>
            ) : (
              <>
                <div className="grid two">
                  <label>
                    Goods Type
                    <select value={goodsType} onChange={(e) => setGoodsType(e.target.value)}>
                      {GOODS_TYPES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </label>
                  <label>
                    Vehicle Allocation
                    <select value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
                      {VEHICLES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
                    </select>
                  </label>
                </div>
                <div className="grid two">
                  <label>
                    Distance (km)
                    <input inputMode="numeric" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} />
                  </label>
                  <label>
                    Delivery Scheduling (Date)
                    <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
                  </label>
                </div>
              </>
            )}

            <label>
              Pickup Address
              <input value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} placeholder="Full pickup address" />
            </label>
            <label>
              Delivery Address
              <input value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} placeholder="Full delivery address" />
            </label>

            <label>
              Payment Method
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Cash">Cash</option>
                <option value="NetBanking">NetBanking</option>
              </select>
            </label>

            <div className="mini-card">
              <p className="mini-title">Price Quote</p>
              <p className="mini-value">{formatINR(quote)}</p>
              <p className="helper-text">Distance-based pricing for Transport; weight/dimensions for Courier.</p>
            </div>

            <button className="btn" type="submit">Create & Get Tracking ID</button>
          </form>
        </article>

        <article className="feature-card">
          <h3>Shipment Tracking</h3>
          <label>
            Enter Tracking ID
            <input value={trackId} onChange={(e) => setTrackId(e.target.value.trim().toUpperCase())} placeholder="e.g. CR-..." />
          </label>

          {!tracked ? (
            <p className="helper-text">Create a shipment or paste a Tracking ID to see status updates.</p>
          ) : (
            <>
              <div className="mini-row">
                <div className="mini-card">
                  <p className="mini-title">Status</p>
                  <p className="mini-value">{tracked.tracking?.status}</p>
                </div>
                <div className="mini-card">
                  <p className="mini-title">Service</p>
                  <p className="mini-value">{tracked.mode === "courier" ? "Courier" : "Transport"}</p>
                  <p className="helper-text">{formatINR(tracked.quote)} · {tracked.deliveryDate}</p>
                </div>
              </div>

              <div className="btn-group">
                <button className="btn secondary" type="button" onClick={advanceStatus}>Advance Status</button>
                <button className="btn ghost" type="button" onClick={downloadInvoice}>Download Invoice</button>
              </div>

              <div style={{ marginTop: "0.75rem" }}>
                <label>
                  Proof of Delivery (POD) (demo attach)
                  <input type="file" onChange={onPOD} />
                </label>
                {tracked.podFileName ? <p className="helper-text">Attached: <strong>{tracked.podFileName}</strong></p> : null}
              </div>

              <div className="timeline">
                <p style={{ margin: "0.8rem 0 0.4rem", fontWeight: 700 }}>Status Updates</p>
                <ul className="list">
                  {(tracked.tracking?.events || []).slice(0, 8).map((ev) => (
                    <li key={`${ev.at}-${ev.label}`}>
                      <strong>{new Date(ev.at).toLocaleString()}</strong> — {ev.label}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <p className="helper-text" style={{ marginTop: "0.75rem" }}>
            Tip: This demo stores shipments in your browser so you can refresh and still track.
          </p>
        </article>
      </div>
    </section>
  );
}
