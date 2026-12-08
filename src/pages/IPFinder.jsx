import { useState, useEffect } from "react";

export default function IPFinder() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [lookupIp, setLookupIp] = useState("");
  const [lookupResult, setLookupResult] = useState(null);

  async function fetchMyIP() {
    setLoading(true); setError("");
    try {
      const res = await fetch("https://ipapi.co/json/");
      if (!res.ok) throw new Error("API failed");
      const d = await res.json();
      setData(d);
    } catch (e) {
      setError("Could not fetch IP. Check internet / ad-blocker may block ipapi.co. Try again.");
    }
    setLoading(false);
  }

  useEffect(() => { fetchMyIP(); }, []);

  async function lookup() {
    if (!lookupIp.trim()) return;
    setLookupResult({ loading: true });
    try {
      const res = await fetch(`https://ipapi.co/${lookupIp.trim()}/json/`);
      const d = await res.json();
      if (d.error) setLookupResult({ error: d.reason || "Invalid IP" });
      else setLookupResult(d);
    } catch {
      setLookupResult({ error: "Lookup failed. Try again." });
    }
  }

  function copyValue(label, value) {
    if (!value) return;
    navigator.clipboard.writeText(String(value)).then(() => { setCopied(label); setTimeout(() => setCopied(""), 2000); });
  }

  function renderCard(d, prefix) {
    const rows = [
      { label: "IP Address", value: d.ip },
      { label: "City", value: d.city },
      { label: "Region", value: d.region },
      { label: "Country", value: d.country_name ? `${d.country_name} (${d.country_code})` : d.country },
      { label: "Postal", value: d.postal },
      { label: "Timezone", value: d.timezone },
      { label: "Latitude", value: d.latitude },
      { label: "Longitude", value: d.longitude },
      { label: "ISP / Org", value: d.org },
      { label: "ASN", value: d.asn },
      { label: "Currency", value: d.currency ? `${d.currency} (${d.currency_name})` : "" },
      { label: "Calling Code", value: d.country_calling_code },
    ];
    return (
      <div style={{ display: "grid", gap: 8 }}>
        {rows.filter((r) => r.value).map((r) => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "10px 12px", background: "#f8fafc", borderRadius: 10, fontSize: 13 }}>
            <span style={{ color: "#64748b" }}>{r.label}</span>
            <span style={{ fontWeight: 700, textAlign: "right", wordBreak: "break-all" }}>{r.value} <button onClick={() => copyValue(prefix + r.label, r.value)} style={{ marginLeft: 6, padding: "4px 8px", borderRadius: 6, background: "#000", color: "#fff", fontWeight: 700, fontSize: 10 }}>{copied === prefix + r.label ? "✓" : "Copy"}</button></span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📡 IP Finder</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Find your IP address, location, ISP, timezone. Lookup any IP. Free, no signup. Your IP is shown only to you, in your browser.</p>

      <button onClick={fetchMyIP} disabled={loading} style={{ width: "100%", marginTop: 20, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Locating..." : "🔄 Refresh My IP"}</button>

      {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 14, marginTop: 12, fontSize: 13, color: "#dc2626" }}>{error}</div>}

      {data && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ background: "#0f172a", borderRadius: 12, padding: 16, textAlign: "center", marginBottom: 14 }}>
            <div style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>YOUR IP ADDRESS</div>
            <div style={{ color: "#fff", fontSize: 28, fontWeight: 800, fontFamily: "monospace", marginTop: 4 }}>{data.ip}</div>
            <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{data.city}, {data.region}, {data.country_name} {data.country_code === "PK" ? "🇵🇰" : data.country_code === "AE" ? "🇦🇪" : data.country_code === "IN" ? "🇮🇳" : data.country_code === "SA" ? "🇸🇦" : ""}</div>
            <button onClick={() => copyValue("myip", data.ip)} style={{ marginTop: 10, padding: "8px 14px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied === "myip" ? "✓ Copied!" : "📋 Copy IP"}</button>
          </div>
          {renderCard(data, "my-")}
          <a href={`https://www.google.com/maps?q=${data.latitude},${data.longitude}`} target="_blank" rel="noopener" style={{ display: "block", marginTop: 12, padding: 12, borderRadius: 10, background: "#f59e0b", color: "#fff", textAlign: "center", textDecoration: "none", fontWeight: 700, fontSize: 13 }}>📍 View on Google Maps →</a>
        </div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Lookup Any IP Address:</div>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <input value={lookupIp} onChange={(e) => setLookupIp(e.target.value)} placeholder="e.g. 8.8.8.8" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", fontFamily: "monospace" }} />
          <button onClick={lookup} style={{ padding: "12px 18px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700 }}>Lookup</button>
        </div>
        {lookupResult && !lookupResult.loading && !lookupResult.error && <div style={{ marginTop: 12 }}>{renderCard(lookupResult, "lk-")}</div>}
        {lookupResult?.error && <div style={{ marginTop: 12, color: "#dc2626", fontSize: 13 }}>{lookupResult.error}</div>}
        {lookupResult?.loading && <div style={{ marginTop: 12, fontSize: 13 }}>Looking up...</div>}
      </div>

      <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
        🔒 <b>Privacy:</b> Your IP is fetched from ipapi.co and shown only to you. WanaLab does not store it. Location is approximate (city-level, from ISP), not your exact home.
      </div>
    </main>
  );
}
