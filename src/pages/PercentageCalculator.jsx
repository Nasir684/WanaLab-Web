import { useState } from "react";

export default function PercentageCalculator() {
  const [mode, setMode] = useState("what");
  const [a, setA] = useState("20");
  const [b, setB] = useState("200");
  const [c, setC] = useState("");
  const [copied, setCopied] = useState(false);

  function calc() {
    const x = parseFloat(a), y = parseFloat(b), z = parseFloat(c);
    if (mode === "what") {
      if (isNaN(x) || isNaN(y)) return null;
      const res = (x / 100) * y;
      return { main: `${x}% of ${y} = ${res.toLocaleString()}`, detail: `Formula: (${x} ÷ 100) × ${y} = ${res}`, value: res };
    }
    if (mode === "isWhat") {
      if (isNaN(x) || isNaN(y) || y === 0) return null;
      const res = (x / y) * 100;
      return { main: `${x} is ${res.toFixed(2)}% of ${y}`, detail: `Formula: (${x} ÷ ${y}) × 100 = ${res.toFixed(2)}%`, value: res };
    }
    if (mode === "increase") {
      if (isNaN(x) || isNaN(y) || x === 0) return null;
      const res = ((y - x) / x) * 100;
      const dir = res >= 0 ? "increase" : "decrease";
      return { main: `From ${x} to ${y} = ${Math.abs(res).toFixed(2)}% ${dir}`, detail: `Formula: ((${y} - ${x}) ÷ ${x}) × 100 = ${res.toFixed(2)}%`, value: res };
    }
    if (mode === "add") {
      if (isNaN(x) || isNaN(y)) return null;
      const res = y + (y * x) / 100;
      return { main: `${y} + ${x}% = ${res.toLocaleString()}`, detail: `Formula: ${y} + (${y} × ${x} ÷ 100) = ${res}`, value: res };
    }
    if (mode === "subtract") {
      if (isNaN(x) || isNaN(y)) return null;
      const res = y - (y * x) / 100;
      return { main: `${y} - ${x}% = ${res.toLocaleString()}`, detail: `Formula: ${y} - (${y} × ${x} ÷ 100) = ${res}`, value: res };
    }
    return null;
  }

  const result = calc();

  function copyResult() {
    if (!result) return;
    navigator.clipboard.writeText(result.main).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const MODES = [
    { key: "what", label: "What is X% of Y?", aLabel: "Percentage %", bLabel: "Number", phA: "20", phB: "200" },
    { key: "isWhat", label: "X is what % of Y?", aLabel: "X (part)", bLabel: "Y (whole)", phA: "50", phB: "200" },
    { key: "increase", label: "% Increase / Decrease", aLabel: "Old value", bLabel: "New value", phA: "100", phB: "120" },
    { key: "add", label: "Add X% to Y", aLabel: "Percentage %", bLabel: "Number", phA: "10", phB: "1000" },
    { key: "subtract", label: "Subtract X% from Y", aLabel: "Percentage %", bLabel: "Number", phA: "20", phB: "1000" },
  ];
  const current = MODES.find((m) => m.key === mode);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>% Percentage Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate percentages, increase, decrease, discount, marks %. Free, instant, browser-only. Perfect for shop, school, salary.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        {MODES.map((m) => (
          <button key={m.key} onClick={() => { setMode(m.key); setCopied(false); }} style={{ flex: "1 1 140px", padding: 12, borderRadius: 10, background: mode === m.key ? "#000" : "#fff", color: mode === m.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>{m.label}</button>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>{current.aLabel}:
            <input value={a} onChange={(e) => setA(e.target.value)} type="number" placeholder={current.phA} style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>{current.bLabel}:
            <input value={b} onChange={(e) => setB(e.target.value)} type="number" placeholder={current.phB} style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
          </label>
        </div>

        {result ? (
          <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 16, textAlign: "center" }}>
            <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>{result.main}</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>{result.detail}</div>
            <button onClick={copyResult} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
          </div>
        ) : (
          <div style={{ background: "#f8fafc", borderRadius: 12, padding: 20, marginTop: 16, textAlign: "center", color: "#999", fontSize: 13 }}>Enter numbers to see result instantly</div>
        )}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Quick Examples:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <button onClick={() => { setMode("what"); setA("20"); setB("500"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>20% of 500 = 100</button>
          <button onClick={() => { setMode("isWhat"); setA("45"); setB("300"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>45 is ?% of 300</button>
          <button onClick={() => { setMode("increase"); setA("100"); setB("150"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>100 → 150 = 50% ↑</button>
          <button onClick={() => { setMode("subtract"); setA("20"); setB("1000"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>1000 - 20% = 800</button>
        </div>
      </div>
    </main>
  );
}
