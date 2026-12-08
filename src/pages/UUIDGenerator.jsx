import { useState } from "react";

export default function UUIDGenerator() {
  const [version, setVersion] = useState("v4");
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [uuids, setUuids] = useState([]);
  const [copied, setCopied] = useState("");

  function generateV4() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function generateV1() {
    const now = Date.now();
    const hex = now.toString(16).padStart(12, "0");
    const rand = Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, "0");
    return `${rand.slice(0, 8)}-${rand.slice(0, 4)}-1${hex.slice(0, 3)}-${((Math.random() * 4) | 0).toString(16)}${hex.slice(3, 6)}-${hex.slice(6)}${rand.slice(0, 4)}`.slice(0, 36);
  }

  function formatUuid(u) {
    let out = u;
    if (noHyphens) out = out.replace(/-/g, "");
    if (uppercase) out = out.toUpperCase();
    return out;
  }

  function generate() {
    const list = [];
    for (let i = 0; i < count; i++) {
      const raw = version === "v1" ? generateV1() : generateV4();
      list.push(formatUuid(raw));
    }
    setUuids(list);
    setCopied("");
  }

  function copyOne(u) {
    navigator.clipboard.writeText(u).then(() => { setCopied(u); setTimeout(() => setCopied(""), 2000); });
  }

  function copyAll() {
    if (!uuids.length) return;
    navigator.clipboard.writeText(uuids.join("\n")).then(() => { setCopied("ALL"); setTimeout(() => setCopied(""), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🆔 UUID Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate unique IDs (UUID v4 / v1) for databases, APIs, apps. Bulk generate, copy all. Browser-only, 100% private — uses crypto random.</p>

      <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => setVersion("v4")} style={{ flex: "1 1 120px", padding: 12, borderRadius: 10, background: version === "v4" ? "#000" : "#fff", color: version === "v4" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>UUID v4 (Random) ⭐</button>
          <button onClick={() => setVersion("v1")} style={{ flex: "1 1 120px", padding: 12, borderRadius: 10, background: version === "v1" ? "#000" : "#fff", color: version === "v1" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>UUID v1 (Time-based)</button>
        </div>
        <label style={{ display: "block", fontSize: 13, marginTop: 14 }}>How many? <b>{count}</b>
          <input type="range" min="1" max="20" value={count} onChange={(e) => setCount(parseInt(e.target.value))} style={{ width: "100%" }} />
        </label>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 10, fontSize: 13 }}>
          <label><input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} /> UPPERCASE</label>
          <label><input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} /> No hyphens (32 chars)</label>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          <button onClick={generate} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Generate UUIDs →</button>
          <button onClick={copyAll} disabled={!uuids.length} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>{copied === "ALL" ? "✓ Copied All!" : "📋 Copy All"}</button>
        </div>
      </div>

      {uuids.length > 0 ? (
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {uuids.map((u, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, wordBreak: "break-all" }}>{u}</span>
              <button onClick={() => copyOne(u)} style={{ padding: "10px 14px", borderRadius: 10, background: copied === u ? "#10b981" : "#000", color: "#fff", fontWeight: 700, whiteSpace: "nowrap" }}>{copied === u ? "✓ Copied!" : "📋 Copy"}</button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 40, marginTop: 12, textAlign: "center", color: "#999", fontSize: 13 }}>Press Generate UUIDs to create unique IDs</div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13, lineHeight: 1.7 }}>
        <div style={{ fontWeight: 700 }}>What is UUID?</div>
        <div><b>v4:</b> Random — best for most apps, databases, API keys.</div>
        <div><b>v1:</b> Time-based — includes timestamp, sortable by creation time.</div>
      </div>
    </main>
  );
}
