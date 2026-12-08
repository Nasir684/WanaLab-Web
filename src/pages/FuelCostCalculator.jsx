import { useState } from "react";

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState("100");
  const [distanceUnit, setDistanceUnit] = useState("km");
  const [mileage, setMileage] = useState("15");
  const [mileageUnit, setMileageUnit] = useState("kmpl");
  const [price, setPrice] = useState("280");
  const [currency, setCurrency] = useState("PKR");
  const [passengers, setPassengers] = useState("1");
  const [roundTrip, setRoundTrip] = useState(false);
  const [copied, setCopied] = useState(false);

  const D = parseFloat(distance) || 0;
  const M = parseFloat(mileage) || 0;
  const P = parseFloat(price) || 0;
  const Pass = parseInt(passengers) || 1;

  const distKm = distanceUnit === "km" ? D : D * 1.60934;
  const totalDist = roundTrip ? distKm * 2 : distKm;
  const mileageKmpl = mileageUnit === "kmpl" ? M : mileageUnit === "mpl" ? M * 0.621371 : 100 / (M || 1) * 0 + (235.214 / M); // L/100km -> kmpl
  // Simpler: if L/100km, kmpl = 100 / Lper100
  const kmpl = mileageUnit === "l100" ? 100 / M : mileageUnit === "mpl" ? M * 1.60934 : M;

  const fuelNeeded = kmpl ? totalDist / kmpl : 0;
  const totalCost = fuelNeeded * P;
  const costPerKm = totalDist ? totalCost / totalDist : 0;
  const costPerPerson = totalCost / Pass;

  const sym = currency === "PKR" ? "Rs" : currency === "USD" ? "$" : currency === "INR" ? "₹" : currency === "AED" ? "د.إ" : "﷼";
  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 1 });

  function copyResult() {
    navigator.clipboard.writeText(`Trip ${fmt(totalDist)} km: Fuel ${fmt(fuelNeeded)} L, Cost ${sym} ${fmt(totalCost)} (${sym} ${fmt(costPerKm)}/km)${Pass > 1 ? `, Per person ${sym} ${fmt(costPerPerson)}` : ""}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const TRIPS = [
    { label: "Wana → D.I. Khan", km: 120, mileage: 15 },
    { label: "Wana → Peshawar", km: 350, mileage: 15 },
    { label: "Islamabad → Lahore", km: 380, mileage: 15 },
    { label: "Karachi → Hyderabad", km: 160, mileage: 14 },
    { label: "Dubai → Abu Dhabi", km: 130, mileage: 14 },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>⛽ Fuel Cost Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate petrol / diesel cost for any trip. Know fuel needed, cost per km, split with friends. Free, private, browser-only.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        {TRIPS.map((t) => (
          <button key={t.label} onClick={() => { setDistance(String(t.km)); setMileage(String(t.mileage)); setRoundTrip(false); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>{t.label} ({t.km} km)</button>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Currency:
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
            <option value="PKR">PKR — Rupee</option><option value="USD">USD — Dollar</option><option value="INR">INR — Rupee</option><option value="AED">AED — Dirham</option><option value="SAR">SAR — Riyal</option>
          </select>
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Distance:
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <input value={distance} onChange={(e) => setDistance(e.target.value)} type="number" placeholder="100" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 16, fontWeight: 700 }} />
              <select value={distanceUnit} onChange={(e) => setDistanceUnit(e.target.value)} style={{ padding: 10, borderRadius: 10 }}><option value="km">km</option><option value="miles">miles</option></select>
            </div>
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Vehicle Mileage / Average:
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <input value={mileage} onChange={(e) => setMileage(e.target.value)} type="number" placeholder="15" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 16, fontWeight: 700 }} />
              <select value={mileageUnit} onChange={(e) => setMileageUnit(e.target.value)} style={{ padding: 10, borderRadius: 10 }}><option value="kmpl">km / litre</option><option value="mpl">miles / litre</option><option value="l100">L / 100km</option></select>
            </div>
          </label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Fuel Price per Litre ({sym}):
            <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="280" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Passengers (split cost):
            <input value={passengers} onChange={(e) => setPassengers(e.target.value)} type="number" min="1" placeholder="1" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
        </div>

        <label style={{ display: "block", fontSize: 13, marginTop: 12 }}><input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} /> Round Trip (×2 distance)</label>
      </div>

      {D > 0 && M > 0 && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>TRIP: {fmt(totalDist)} km {roundTrip ? "(Round Trip)" : "(One Way)"}</div>
          <div style={{ color: "#fff", fontSize: 32, fontWeight: 800, marginTop: 6 }}>Total Cost: {sym} {fmt(totalCost)}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 14, fontSize: 12 }}>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Fuel Needed</div><div style={{ color: "#fff", fontWeight: 700 }}>{fmt(fuelNeeded)} litres</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Cost / km</div><div style={{ color: "#fff", fontWeight: 700 }}>{sym} {fmt(costPerKm)}</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Per Person</div><div style={{ color: "#fff", fontWeight: 700 }}>{sym} {fmt(costPerPerson)}</div></div>
          </div>
          <button onClick={copyResult} style={{ marginTop: 14, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
        </div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#666" }}>
        <b>Current fuel prices (approx, check local pump):</b> Pakistan Petrol ~ Rs 280/L • Diesel ~ Rs 285/L • UAE ~ AED 2.8/L • India ~ ₹100/L • Saudi ~ SAR 2.3/L. Enter your local price above for exact cost.
      </div>
    </main>
  );
}
