import { useState } from "react";

export default function TipCalculator() {
  const [bill, setBill] = useState("1000");
  const [tipPct, setTipPct] = useState(15);
  const [customTip, setCustomTip] = useState("");
  const [people, setPeople] = useState("2");
  const [currency, setCurrency] = useState("PKR");
  const [roundUp, setRoundUp] = useState(false);
  const [copied, setCopied] = useState(false);

  const B = parseFloat(bill) || 0;
  const P = parseInt(people) || 1;
  const tipPercent = customTip !== "" ? parseFloat(customTip) || 0 : tipPct;

  let tip = (B * tipPercent) / 100;
  let total = B + tip;
  if (roundUp) {
    total = Math.ceil(total / 10) * 10;
    tip = total - B;
  }
  const perPerson = total / P;
  const tipPerPerson = tip / P;

  const sym = currency === "PKR" ? "Rs" : currency === "USD" ? "$" : currency === "INR" ? "₹" : currency === "AED" ? "د.إ" : "﷼";
  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });

  function copyResult() {
    navigator.clipboard.writeText(`Bill ${sym} ${fmt(B)} + Tip ${tipPercent}% (${sym} ${fmt(tip)}) = Total ${sym} ${fmt(total)} | ${P} people = ${sym} ${fmt(perPerson)} each`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const TIPS = [0, 5, 10, 15, 20, 25];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>💰 Tip Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate tip, total bill, split with friends. For restaurant, hotel, taxi, delivery. Free, instant, browser-only.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Currency:
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
            <option value="PKR">PKR — Rupee</option><option value="USD">USD — Dollar</option><option value="INR">INR — Rupee</option><option value="AED">AED — Dirham</option><option value="SAR">SAR — Riyal</option>
          </select>
        </label>

        <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Bill Amount:
          <input value={bill} onChange={(e) => setBill(e.target.value)} type="number" placeholder="1000" style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
        </label>

        <div style={{ fontSize: 13, fontWeight: 700, marginTop: 14 }}>Tip %:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          {TIPS.map((t) => (
            <button key={t} onClick={() => { setTipPct(t); setCustomTip(""); }} style={{ flex: "1 1 50px", padding: 12, borderRadius: 10, background: tipPercent === t && customTip === "" ? "#000" : "#f1f5f9", color: tipPercent === t && customTip === "" ? "#fff" : "#000", fontWeight: 700 }}>{t}%</button>
          ))}
          <input value={customTip} onChange={(e) => setCustomTip(e.target.value)} type="number" placeholder="Custom %" style={{ flex: "1 1 80px", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", fontWeight: 700 }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Split between (people):
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <button onClick={() => setPeople(String(Math.max(1, P - 1)))} style={{ padding: "12px 16px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>−</button>
              <input value={people} onChange={(e) => setPeople(e.target.value)} type="number" min="1" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center", fontWeight: 700 }} />
              <button onClick={() => setPeople(String(P + 1))} style={{ padding: "12px 16px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>+</button>
            </div>
          </label>
          <label style={{ fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 8, marginTop: 22 }}>
            <input type="checkbox" checked={roundUp} onChange={(e) => setRoundUp(e.target.checked)} /> Round total up to nearest 10
          </label>
        </div>
      </div>

      {B > 0 && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontSize: 12 }}>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 12 }}><div style={{ color: "#94a3b8" }}>Bill</div><div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{sym} {fmt(B)}</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 12 }}><div style={{ color: "#94a3b8" }}>Tip ({tipPercent}%)</div><div style={{ color: "#4ade80", fontWeight: 700, fontSize: 16 }}>{sym} {fmt(tip)}</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 12 }}><div style={{ color: "#94a3b8" }}>Total</div><div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{sym} {fmt(total)}</div></div>
          </div>
          <div style={{ color: "#fff", fontSize: 28, fontWeight: 800, marginTop: 16 }}>Each pays: {sym} {fmt(perPerson)} <span style={{ fontSize: 13, fontWeight: 400, color: "#94a3b8" }}>({P} {P === 1 ? "person" : "people"})</span></div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>Tip per person: {sym} {fmt(tipPerPerson)}</div>
          <button onClick={copyResult} style={{ marginTop: 14, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
        </div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 12, lineHeight: 1.6, color: "#666" }}>
        <b>Tip guide:</b> Restaurant 10-15% • Hotel staff 5-10% • Taxi — round up • Delivery 10% • In Pakistan tipping is optional but appreciated. In UAE / US, 15-20% is normal.
      </div>
    </main>
  );
}
