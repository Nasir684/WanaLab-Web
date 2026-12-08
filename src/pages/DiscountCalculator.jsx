import { useState } from "react";

export default function DiscountCalculator() {
  const [price, setPrice] = useState("1000");
  const [discount, setDiscount] = useState("20");
  const [extraDiscount, setExtraDiscount] = useState("0");
  const [quantity, setQuantity] = useState("1");
  const [currency, setCurrency] = useState("PKR");
  const [copied, setCopied] = useState(false);

  const P = parseFloat(price) || 0;
  const D = parseFloat(discount) || 0;
  const ED = parseFloat(extraDiscount) || 0;
  const Q = parseInt(quantity) || 1;

  const discountAmt = (P * D) / 100;
  const afterFirst = P - discountAmt;
  const extraAmt = (afterFirst * ED) / 100;
  const finalPrice = afterFirst - extraAmt;
  const totalSaved = (P - finalPrice) * Q;
  const totalPay = finalPrice * Q;
  const totalOriginal = P * Q;
  const totalPct = P ? ((P - finalPrice) / P) * 100 : 0;

  const sym = currency === "PKR" ? "Rs" : currency === "USD" ? "$" : currency === "INR" ? "₹" : currency === "AED" ? "د.إ" : "﷼";
  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });

  function copyResult() {
    navigator.clipboard.writeText(`Original ${sym} ${fmt(P)} - ${D}% discount${ED ? ` - ${ED}% extra` : ""} = ${sym} ${fmt(finalPrice)} (You save ${sym} ${fmt(P - finalPrice)}) x ${Q} = Pay ${sym} ${fmt(totalPay)}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const PRESETS = [
    { label: "10% Off", d: 10 },
    { label: "20% Off", d: 20 },
    { label: "30% Off", d: 30 },
    { label: "50% Off 🔥", d: 50 },
    { label: "70% Off", d: 70 },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🏷️ Discount Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate sale price, savings, double discount. Know the real price before you buy. Perfect for Daraz, Amazon, AliExpress sales. Browser-only.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Currency:
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
            <option value="PKR">PKR — Rupee</option><option value="USD">USD — Dollar</option><option value="INR">INR — Rupee</option><option value="AED">AED — Dirham</option><option value="SAR">SAR — Riyal</option>
          </select>
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Original Price:
            <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="1000" style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Discount %:
            <input value={discount} onChange={(e) => setDiscount(e.target.value)} type="number" placeholder="20" style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
          </label>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {PRESETS.map((p) => (
            <button key={p.label} onClick={() => setDiscount(String(p.d))} style={{ padding: "8px 12px", borderRadius: 999, background: discount === String(p.d) ? "#000" : "#f1f5f9", color: discount === String(p.d) ? "#fff" : "#000", fontWeight: 700, fontSize: 12 }}>{p.label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Extra Discount % (coupon):
            <input value={extraDiscount} onChange={(e) => setExtraDiscount(e.target.value)} type="number" placeholder="0" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Quantity:
            <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" min="1" placeholder="1" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
        </div>
      </div>

      {P > 0 && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
          <div style={{ color: "#94a3b8", fontSize: 12, textDecoration: "line-through" }}>Original: {sym} {fmt(P)} {Q > 1 && `× ${Q} = ${sym} ${fmt(totalOriginal)}`}</div>
          <div style={{ color: "#fff", fontSize: 36, fontWeight: 800, marginTop: 6 }}>You Pay: {sym} {fmt(finalPrice)} <span style={{ fontSize: 14, fontWeight: 400 }}>{Q > 1 && `each • Total ${sym} ${fmt(totalPay)}`}</span></div>
          <div style={{ color: "#4ade80", fontSize: 16, fontWeight: 700, marginTop: 6 }}>🎉 You Save: {sym} {fmt(P - finalPrice)} ({totalPct.toFixed(1)}% OFF) {Q > 1 && `• Total save ${sym} ${fmt(totalSaved)}`}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 14, fontSize: 12 }}>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>1st Discount</div><div style={{ color: "#fff", fontWeight: 700 }}>- {sym} {fmt(discountAmt)}</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Extra Coupon</div><div style={{ color: "#fff", fontWeight: 700 }}>- {sym} {fmt(extraAmt)}</div></div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Final Price</div><div style={{ color: "#fff", fontWeight: 700 }}>{sym} {fmt(finalPrice)}</div></div>
          </div>
          <button onClick={copyResult} style={{ marginTop: 14, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
        </div>
      )}

      <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
        💡 <b>Shop smart:</b> 20% + 10% extra is NOT 30% off. It's 28% off — because 2nd discount applies on already-discounted price. This calculator shows the true price.
      </div>
    </main>
  );
}
