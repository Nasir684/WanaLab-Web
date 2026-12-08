import { useState } from "react";

const CATEGORIES = {
  length: {
    label: "📏 Length",
    base: "m",
    units: [
      { code: "mm", name: "Millimeter", toBase: 0.001 },
      { code: "cm", name: "Centimeter", toBase: 0.01 },
      { code: "m", name: "Meter", toBase: 1 },
      { code: "km", name: "Kilometer", toBase: 1000 },
      { code: "inch", name: "Inch", toBase: 0.0254 },
      { code: "ft", name: "Foot", toBase: 0.3048 },
      { code: "yard", name: "Yard", toBase: 0.9144 },
      { code: "mile", name: "Mile", toBase: 1609.34 },
    ],
  },
  weight: {
    label: "⚖️ Weight",
    base: "kg",
    units: [
      { code: "mg", name: "Milligram", toBase: 0.000001 },
      { code: "g", name: "Gram", toBase: 0.001 },
      { code: "kg", name: "Kilogram", toBase: 1 },
      { code: "ton", name: "Tonne", toBase: 1000 },
      { code: "oz", name: "Ounce", toBase: 0.0283495 },
      { code: "lb", name: "Pound", toBase: 0.453592 },
      { code: "maund", name: "Maund (Pak)", toBase: 40 },
      { code: "ser", name: "Ser (Pak)", toBase: 0.933 },
    ],
  },
  temp: {
    label: "🌡️ Temperature",
    base: "C",
    units: [
      { code: "C", name: "Celsius °C" },
      { code: "F", name: "Fahrenheit °F" },
      { code: "K", name: "Kelvin K" },
    ],
  },
  speed: {
    label: "🚗 Speed",
    base: "kmh",
    units: [
      { code: "kmh", name: "km/h", toBase: 1 },
      { code: "mph", name: "Miles/h", toBase: 1.60934 },
      { code: "ms", name: "m/s", toBase: 3.6 },
      { code: "knot", name: "Knots", toBase: 1.852 },
    ],
  },
  area: {
    label: "📐 Area",
    base: "m2",
    units: [
      { code: "m2", name: "Sq Meter", toBase: 1 },
      { code: "km2", name: "Sq Kilometer", toBase: 1000000 },
      { code: "ft2", name: "Sq Foot", toBase: 0.092903 },
      { code: "acre", name: "Acre", toBase: 4046.86 },
      { code: "marla", name: "Marla (Pak)", toBase: 25.2929 },
      { code: "kanal", name: "Kanal (Pak)", toBase: 505.857 },
      { code: "hectare", name: "Hectare", toBase: 10000 },
    ],
  },
  data: {
    label: "💾 Data",
    base: "MB",
    units: [
      { code: "B", name: "Bytes", toBase: 0.000001 },
      { code: "KB", name: "Kilobytes", toBase: 0.001 },
      { code: "MB", name: "Megabytes", toBase: 1 },
      { code: "GB", name: "Gigabytes", toBase: 1000 },
      { code: "TB", name: "Terabytes", toBase: 1000000 },
    ],
  },
  time: {
    label: "⏰ Time",
    base: "s",
    units: [
      { code: "s", name: "Seconds", toBase: 1 },
      { code: "min", name: "Minutes", toBase: 60 },
      { code: "hr", name: "Hours", toBase: 3600 },
      { code: "day", name: "Days", toBase: 86400 },
      { code: "week", name: "Weeks", toBase: 604800 },
      { code: "month", name: "Months (30d)", toBase: 2592000 },
      { code: "year", name: "Years (365d)", toBase: 31536000 },
    ],
  },
};

export default function UnitConverter() {
  const [cat, setCat] = useState("length");
  const [from, setFrom] = useState("km");
  const [to, setTo] = useState("mile");
  const [value, setValue] = useState("10");
  const [copied, setCopied] = useState(false);

  const units = CATEGORIES[cat].units;

  function convert(v, f, t) {
    if (cat === "temp") {
      let c = v;
      if (f === "F") c = (v - 32) * 5 / 9;
      if (f === "K") c = v - 273.15;
      if (t === "C") return c;
      if (t === "F") return c * 9 / 5 + 32;
      if (t === "K") return c + 273.15;
      return c;
    }
    const fromU = units.find((u) => u.code === f);
    const toU = units.find((u) => u.code === t);
    const baseVal = v * fromU.toBase;
    return baseVal / toU.toBase;
  }

  const v = parseFloat(value) || 0;
  const result = convert(v, from, to);

  function switchCat(newCat) {
    setCat(newCat);
    const u = CATEGORIES[newCat].units;
    setFrom(u[0].code);
    setTo(u[1]?.code || u[0].code);
  }

  function swap() { setFrom(to); setTo(from); }

  function copyResult() {
    navigator.clipboard.writeText(`${v} ${from} = ${result.toFixed(4)} ${to}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const PRESETS = {
    length: [{ label: "10 km → miles", v: 10, f: "km", t: "mile" }, { label: "5 ft → cm", v: 5, f: "ft", t: "cm" }],
    weight: [{ label: "1 kg → lbs", v: 1, f: "kg", t: "lb" }, { label: "40 kg → maund", v: 40, f: "kg", t: "maund" }],
    area: [{ label: "1 Kanal → Marla", v: 1, f: "kanal", t: "marla" }, { label: "1 Acre → Kanal", v: 1, f: "acre", t: "kanal" }],
    temp: [{ label: "100°C → °F", v: 100, f: "C", t: "F" }, { label: "37°C → °F (body)", v: 37, f: "C", t: "F" }],
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📏 Unit Converter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Convert length, weight, temperature, speed, area, data, time. Includes Pakistani units — Marla, Kanal, Maund, Ser. Free, instant, browser-only.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        {Object.entries(CATEGORIES).map(([key, c]) => (
          <button key={key} onClick={() => switchCat(key)} style={{ padding: "10px 14px", borderRadius: 999, background: cat === key ? "#000" : "#f1f5f9", color: cat === key ? "#fff" : "#000", fontWeight: 700, fontSize: 12 }}>{c.label}</button>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Value:
          <input value={value} onChange={(e) => setValue(e.target.value)} type="number" style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
        </label>

        <div style={{ display: "flex", gap: 10, alignItems: "flex-end", marginTop: 14 }}>
          <label style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>From:
            <select value={from} onChange={(e) => setFrom(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }}>
              {units.map((u) => <option key={u.code} value={u.code}>{u.name} ({u.code})</option>)}
            </select>
          </label>
          <button onClick={swap} style={{ padding: "12px 14px", borderRadius: 10, background: "#f59e0b", color: "#fff", fontWeight: 700, border: 0 }}>⇄</button>
          <label style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>To:
            <select value={to} onChange={(e) => setTo(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }}>
              {units.map((u) => <option key={u.code} value={u.code}>{u.name} ({u.code})</option>)}
            </select>
          </label>
        </div>

        <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 16, textAlign: "center" }}>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>{v} {from} =</div>
          <div style={{ color: "#fff", fontSize: 32, fontWeight: 800 }}>{result.toLocaleString(undefined, { maximumFractionDigits: 4 })} {to}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>1 {from} = {convert(1, from, to).toFixed(4)} {to}</div>
          <button onClick={copyResult} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12, fontSize: 12 }}>
          {units.filter((u) => u.code !== from).slice(0, 6).map((u) => (
            <div key={u.code} style={{ background: "#f8fafc", borderRadius: 10, padding: 10, textAlign: "center" }}>
              <div style={{ color: "#888" }}>{u.name}</div>
              <div style={{ fontWeight: 700 }}>{convert(v, from, u.code).toLocaleString(undefined, { maximumFractionDigits: 3 })} {u.code}</div>
            </div>
          ))}
        </div>

        {PRESETS[cat] && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            {PRESETS[cat].map((p) => (
              <button key={p.label} onClick={() => { setValue(String(p.v)); setFrom(p.f); setTo(p.t); }} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>{p.label}</button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
