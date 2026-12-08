import { useState } from "react";

export default function TimeCalculator() {
  const [mode, setMode] = useState("add");
  const [h1, setH1] = useState("2");
  const [m1, setM1] = useState("30");
  const [s1, setS1] = useState("0");
  const [h2, setH2] = useState("1");
  const [m2, setM2] = useState("45");
  const [s2, setS2] = useState("0");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:30");
  const [copied, setCopied] = useState(false);

  function toSeconds(h, m, s) { return (parseInt(h) || 0) * 3600 + (parseInt(m) || 0) * 60 + (parseInt(s) || 0); }
  function formatSec(total) {
    const sign = total < 0 ? "-" : "";
    total = Math.abs(total);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${sign}${h}h ${m}m ${s}s`;
  }
  function formatClock(total) {
    total = ((total % 86400) + 86400) % 86400;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  const t1 = toSeconds(h1, m1, s1);
  const t2 = toSeconds(h2, m2, s2);
  const addResult = t1 + t2;
  const subResult = t1 - t2;

  function timeToSec(t) {
    const [h, m] = t.split(":").map(Number);
    return h * 3600 + m * 60;
  }
  const duration = timeToSec(endTime) - timeToSec(startTime);
  const durationDisplay = duration < 0 ? duration + 86400 : duration;

  function copyResult(text) {
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const PRESETS = [
    { label: "Work Day 9-5", s: "09:00", e: "17:00" },
    { label: "School 8-2", s: "08:00", e: "14:00" },
    { label: "Night Shift", s: "22:00", e: "06:00" },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>⏰ Time Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Add / subtract time, calculate duration between two times, work hours. Perfect for salary, shifts, study. Free, browser-only.</p>

      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <button onClick={() => setMode("add")} style={{ flex: 1, padding: 12, borderRadius: 10, background: mode === "add" ? "#000" : "#fff", color: mode === "add" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>Add / Subtract Time</button>
        <button onClick={() => setMode("duration")} style={{ flex: 1, padding: 12, borderRadius: 10, background: mode === "duration" ? "#000" : "#fff", color: mode === "duration" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>Duration Between Times</button>
      </div>

      {mode === "add" ? (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Time 1:</div>
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <input value={h1} onChange={(e) => setH1(e.target.value)} type="number" placeholder="H" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
                <input value={m1} onChange={(e) => setM1(e.target.value)} type="number" placeholder="M" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
                <input value={s1} onChange={(e) => setS1(e.target.value)} type="number" placeholder="S" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
              </div>
              <div style={{ fontSize: 11, color: "#888", textAlign: "center", marginTop: 4 }}>Hours • Minutes • Seconds</div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Time 2:</div>
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <input value={h2} onChange={(e) => setH2(e.target.value)} type="number" placeholder="H" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
                <input value={m2} onChange={(e) => setM2(e.target.value)} type="number" placeholder="M" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
                <input value={s2} onChange={(e) => setS2(e.target.value)} type="number" placeholder="S" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", textAlign: "center" }} />
              </div>
              <div style={{ fontSize: 11, color: "#888", textAlign: "center", marginTop: 4 }}>Hours • Minutes • Seconds</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
            <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 16, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#666" }}>➕ ADD</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>{formatSec(addResult)}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>= {addResult.toLocaleString()} seconds • {(addResult / 60).toFixed(1)} minutes</div>
            </div>
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 16, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#666" }}>➖ SUBTRACT (Time1 − Time2)</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>{formatSec(subResult)}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>= {subResult.toLocaleString()} seconds</div>
            </div>
          </div>
          <button onClick={() => copyResult(`Add: ${formatSec(addResult)} | Subtract: ${formatSec(subResult)}`)} style={{ width: "100%", marginTop: 12, padding: 12, borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy Results"}</button>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Start Time:
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
            <label style={{ fontSize: 13, fontWeight: 700 }}>End Time:
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {PRESETS.map((p) => (
              <button key={p.label} onClick={() => { setStartTime(p.s); setEndTime(p.e); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>{p.label}: {p.s} → {p.e}</button>
            ))}
          </div>

          <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 14, textAlign: "center" }}>
            <div style={{ color: "#94a3b8", fontSize: 12 }}>{startTime} → {endTime} {duration < 0 && "(next day)"}</div>
            <div style={{ color: "#fff", fontSize: 32, fontWeight: 800, marginTop: 6 }}>{formatSec(durationDisplay)}</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>{(durationDisplay / 3600).toFixed(2)} hours • {(durationDisplay / 60).toFixed(0)} minutes • {durationDisplay.toLocaleString()} seconds</div>
            <button onClick={() => copyResult(`Duration ${startTime} to ${endTime} = ${formatSec(durationDisplay)}`)} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
          </div>
        </div>
      )}
    </main>
  );
}
