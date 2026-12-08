import { useState } from "react";

export default function DateCalculator() {
  const [mode, setMode] = useState("between");
  const [date1, setDate1] = useState("2026-01-01");
  const [date2, setDate2] = useState(new Date().toISOString().split("T")[0]);
  const [addDays, setAddDays] = useState("30");
  const [baseDate, setBaseDate] = useState(new Date().toISOString().split("T")[0]);
  const [copied, setCopied] = useState(false);

  function diffBetween() {
    const d1 = new Date(date1 + "T00:00:00");
    const d2 = new Date(date2 + "T00:00:00");
    const diffMs = Math.abs(d2 - d1);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    const months = Math.abs((d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth()));
    const years = (days / 365.25).toFixed(1);
    const weekdays = countWeekdays(d1, d2);
    return { days, weeks, months, years, weekdays, weekends: days - weekdays };
  }

  function countWeekdays(d1, d2) {
    let count = 0;
    const start = new Date(Math.min(d1, d2));
    const end = new Date(Math.max(d1, d2));
    const cur = new Date(start);
    while (cur <= end) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) count++;
      cur.setDate(cur.getDate() + 1);
    }
    return count;
  }

  function addSubtract(isAdd) {
    const base = new Date(baseDate + "T00:00:00");
    const n = parseInt(addDays) || 0;
    const result = new Date(base);
    result.setDate(result.getDate() + (isAdd ? n : -n));
    return result;
  }

  const diff = diffBetween();
  const added = addSubtract(true);
  const subtracted = addSubtract(false);

  function copyResult(text) {
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const fmt = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📅 Date Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Days between two dates, add / subtract days, weekdays count. Perfect for age, deadlines, travel, Ramadan / Eid countdown. Browser-only.</p>

      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <button onClick={() => setMode("between")} style={{ flex: 1, padding: 12, borderRadius: 10, background: mode === "between" ? "#000" : "#fff", color: mode === "between" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>Days Between Dates</button>
        <button onClick={() => setMode("add")} style={{ flex: 1, padding: 12, borderRadius: 10, background: mode === "add" ? "#000" : "#fff", color: mode === "add" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>Add / Subtract Days</button>
      </div>

      {mode === "between" ? (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Start Date:
              <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
            <label style={{ fontSize: 13, fontWeight: 700 }}>End Date:
              <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            <button onClick={() => { setDate1("2026-01-01"); setDate2("2026-12-31"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Full Year 2026</button>
            <button onClick={() => { setDate1(new Date().toISOString().split("T")[0]); setDate2("2026-12-31"); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Today → New Year</button>
            <button onClick={() => { setDate1("2025-01-01"); setDate2(new Date().toISOString().split("T")[0]); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Since 2025</button>
          </div>

          <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 14, textAlign: "center" }}>
            <div style={{ color: "#fff", fontSize: 32, fontWeight: 800 }}>{diff.days.toLocaleString()} days</div>
            <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{fmt(new Date(date1 + "T00:00:00"))} → {fmt(new Date(date2 + "T00:00:00"))}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 14, fontSize: 12 }}>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Weeks</div><div style={{ color: "#fff", fontWeight: 700 }}>{diff.weeks}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Months (approx)</div><div style={{ color: "#fff", fontWeight: 700 }}>{diff.months}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Years (approx)</div><div style={{ color: "#fff", fontWeight: 700 }}>{diff.years}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Weekdays</div><div style={{ color: "#fff", fontWeight: 700 }}>{diff.weekdays}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Weekends</div><div style={{ color: "#fff", fontWeight: 700 }}>{diff.weekends}</div></div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: 10 }}><div style={{ color: "#94a3b8" }}>Hours</div><div style={{ color: "#fff", fontWeight: 700 }}>{(diff.days * 24).toLocaleString()}</div></div>
            </div>
            <button onClick={() => copyResult(`${diff.days} days between ${date1} and ${date2}`)} style={{ marginTop: 14, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
          </div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Start Date:
              <input type="date" value={baseDate} onChange={(e) => setBaseDate(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Days to Add / Subtract:
              <input value={addDays} onChange={(e) => setAddDays(e.target.value)} type="number" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            </label>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {[7, 30, 90, 180, 365].map((d) => (
              <button key={d} onClick={() => setAddDays(String(d))} style={{ padding: "8px 12px", borderRadius: 999, background: addDays === String(d) ? "#000" : "#f1f5f9", color: addDays === String(d) ? "#fff" : "#000", fontWeight: 700, fontSize: 12 }}>{d} days</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
            <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 16, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#666" }}>+ {addDays} days =</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>{fmt(added)}</div>
              <button onClick={() => copyResult(fmt(added))} style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>Copy</button>
            </div>
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 16, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#666" }}>− {addDays} days =</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>{fmt(subtracted)}</div>
              <button onClick={() => copyResult(fmt(subtracted))} style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>Copy</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
