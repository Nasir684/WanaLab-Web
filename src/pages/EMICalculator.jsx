import { useState, useMemo } from "react";

export default function EMICalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("12");
  const [months, setMonths] = useState("24");
  const [currency, setCurrency] = useState("PKR");
  const [copied, setCopied] = useState(false);

  const P = parseFloat(amount) || 0;
  const R = (parseFloat(rate) || 0) / 1200;
  const N = parseInt(months) || 0;

  const { emi, total, interest, schedule } = useMemo(() => {
    if (!P || !N) return { emi: 0, total: 0, interest: 0, schedule: [] };
    let emiVal = 0;
    if (R === 0) emiVal = P / N;
    else emiVal = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalVal = emiVal * N;
    const interestVal = totalVal - P;
    let bal = P;
    const sched = [];
    for (let i = 1; i <= N; i++) {
      const intPart = bal * R;
      const prinPart = emiVal - intPart;
      bal = Math.max(0, bal - prinPart);
      sched.push({ month: i, emi: emiVal, principal: prinPart, interest: intPart, balance: bal });
    }
    return { emi: emiVal, total: totalVal, interest: interestVal, schedule: sched };
  }, [P, R, N]);

  const sym = currency === "PKR" ? "Rs" : currency === "USD" ? "$" : currency === "INR" ? "₹" : currency === "AED" ? "د.إ" : "﷼";
  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });
  const interestPct = total ? (interest / total) * 100 : 0;

  function copyResult() {
    navigator.clipboard.writeText(`Loan ${sym} ${fmt(P)} @ ${rate}% for ${months} months: EMI ${sym} ${fmt(emi)}/month, Total ${sym} ${fmt(total)}, Interest ${sym} ${fmt(interest)}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🏦 Loan EMI Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate monthly EMI for car, home, personal loan. See total interest + full schedule. Free, private, browser-only.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Currency:
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
            <option value="PKR">PKR — Pakistani Rupee</option><option value="USD">USD — Dollar</option><option value="INR">INR — Indian Rupee</option><option value="AED">AED — Dirham</option><option value="SAR">SAR — Riyal</option>
          </select>
        </label>

        <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Loan Amount: {sym} {fmt(P)}
          <input type="range" min="10000" max="10000000" step="10000" value={P} onChange={(e) => setAmount(e.target.value)} style={{ width: "100%" }} />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
        </label>

        <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Interest Rate: {rate}% per year
          <input type="range" min="1" max="30" step="0.5" value={rate} onChange={(e) => setRate(e.target.value)} style={{ width: "100%" }} />
        </label>

        <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Loan Tenure: {months} months ({(N / 12).toFixed(1)} years)
          <input type="range" min="3" max="360" step="1" value={months} onChange={(e) => setMonths(e.target.value)} style={{ width: "100%" }} />
        </label>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <button onClick={() => { setAmount("500000"); setRate("12"); setMonths("24"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Car Loan: 5 Lakh • 12% • 2 yr</button>
          <button onClick={() => { setAmount("3000000"); setRate("10"); setMonths("120"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Home: 30 Lakh • 10% • 10 yr</button>
          <button onClick={() => { setAmount("200000"); setRate("18"); setMonths("12"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Personal: 2 Lakh • 18% • 1 yr</button>
        </div>
      </div>

      {P && N && (
        <>
          <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
            <div style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>YOUR MONTHLY EMI</div>
            <div style={{ color: "#fff", fontSize: 36, fontWeight: 800 }}>{sym} {fmt(emi)} <span style={{ fontSize: 14, fontWeight: 400 }}>/month</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 14 }}>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8", fontSize: 11 }}>Principal</div><div style={{ color: "#fff", fontWeight: 700 }}>{sym} {fmt(P)}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8", fontSize: 11 }}>Total Interest</div><div style={{ color: "#fbbf24", fontWeight: 700 }}>{sym} {fmt(interest)}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8", fontSize: 11 }}>Total Payment</div><div style={{ color: "#fff", fontWeight: 700 }}>{sym} {fmt(total)}</div></div>
            </div>
            <div style={{ display: "flex", height: 14, borderRadius: 999, overflow: "hidden", marginTop: 14 }}>
              <div style={{ width: `${100 - interestPct}%`, background: "#10b981" }} />
              <div style={{ width: `${interestPct}%`, background: "#f59e0b" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginTop: 4 }}><span>● Principal {(100 - interestPct).toFixed(1)}%</span><span>● Interest {interestPct.toFixed(1)}%</span></div>
            <button onClick={copyResult} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
          </div>

          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Monthly Schedule (first 12 months):</div>
            <table style={{ width: "100%", fontSize: 12, marginTop: 10, borderCollapse: "collapse" }}>
              <thead><tr style={{ color: "#888" }}><th style={{ textAlign: "left", padding: 6 }}>Month</th><th style={{ textAlign: "right", padding: 6 }}>EMI</th><th style={{ textAlign: "right", padding: 6 }}>Principal</th><th style={{ textAlign: "right", padding: 6 }}>Interest</th><th style={{ textAlign: "right", padding: 6 }}>Balance</th></tr></thead>
              <tbody>
                {schedule.slice(0, 12).map((r) => (
                  <tr key={r.month} style={{ borderTop: "1px solid #f8fafc" }}><td style={{ padding: 6 }}>{r.month}</td><td style={{ textAlign: "right", padding: 6 }}>{fmt(r.emi)}</td><td style={{ textAlign: "right", padding: 6, color: "#10b981" }}>{fmt(r.principal)}</td><td style={{ textAlign: "right", padding: 6, color: "#f59e0b" }}>{fmt(r.interest)}</td><td style={{ textAlign: "right", padding: 6, fontWeight: 700 }}>{fmt(r.balance)}</td></tr>
                ))}
              </tbody>
            </table>
            {N > 12 && <div style={{ fontSize: 11, color: "#888", marginTop: 8 }}>Showing first 12 of {N} months. EMI stays same every month.</div>}
          </div>
        </>
      )}
    </main>
  );
}
