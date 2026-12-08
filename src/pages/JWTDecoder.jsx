import { useState } from "react";

export default function JWTDecoder() {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [decoded, setDecoded] = useState(null);
  const [copied, setCopied] = useState("");

  const SAMPLE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik5hc2lyIEtoYW4iLCJjaXR5IjoiV2FuYSIsImlhdCI6MTc5OTk5OTk5OSwiZXhwIjoxODk5OTk5OTk5fQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

  function base64UrlDecode(str) {
    let s = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = s.length % 4;
    if (pad) s += "=".repeat(4 - pad);
    const binary = atob(s);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function decode() {
    setError(""); setDecoded(null); setCopied("");
    const t = token.trim();
    if (!t) { setError("Paste a JWT token first."); return; }
    const parts = t.split(".");
    if (parts.length !== 3) { setError("Invalid JWT — must have 3 parts separated by dots: header.payload.signature"); return; }
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      const now = Math.floor(Date.now() / 1000);
      let status = "Valid structure";
      let statusColor = "#10b981";
      if (payload.exp) {
        if (payload.exp < now) { status = `❌ EXPIRED — expired ${new Date(payload.exp * 1000).toLocaleString()}`; statusColor = "#ef4444"; }
        else { status = `✅ Not expired — expires ${new Date(payload.exp * 1000).toLocaleString()}`; statusColor = "#10b981"; }
      }
      setDecoded({ header, payload, signature: parts[2], status, statusColor, alg: header.alg || "?", typ: header.typ || "JWT" });
    } catch (e) {
      setError("Could not decode — invalid base64 / JSON: " + e.message);
    }
  }

  function formatTime(ts) {
    if (!ts) return "—";
    return new Date(ts * 1000).toLocaleString();
  }

  function copyValue(label, value) {
    navigator.clipboard.writeText(value).then(() => { setCopied(label); setTimeout(() => setCopied(""), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔓 JWT Decoder</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Decode JWT tokens instantly. See header, payload, expiry. Signature is NOT verified — this is for debugging only. Never paste real secret tokens. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setToken(SAMPLE)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample JWT</button>
        <button onClick={() => { setToken(""); setDecoded(null); setError(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Paste JWT Token:
        <textarea value={token} onChange={(e) => setToken(e.target.value)} placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0..." style={{ width: "100%", minHeight: 110, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 12, lineHeight: 1.6, fontFamily: "monospace", wordBreak: "break-all" }} />
      </label>
      <button onClick={decode} style={{ width: "100%", marginTop: 12, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Decode JWT →</button>

      {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 13, color: "#dc2626" }}>{error}</div>}

      {decoded && (
        <>
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, fontWeight: 700, color: decoded.statusColor }}>{decoded.status} • Algorithm: {decoded.alg} • Type: {decoded.typ}</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#6366f1" }}>HEADER</span>
                <button onClick={() => copyValue("header", JSON.stringify(decoded.header, null, 2))} style={{ padding: "6px 10px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 11 }}>{copied === "header" ? "✓" : "Copy"}</button>
              </div>
              <pre style={{ fontSize: 12, whiteSpace: "pre-wrap", wordBreak: "break-word", marginTop: 8, background: "#f8fafc", padding: 10, borderRadius: 10 }}>{JSON.stringify(decoded.header, null, 2)}</pre>
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#10b981" }}>PAYLOAD</span>
                <button onClick={() => copyValue("payload", JSON.stringify(decoded.payload, null, 2))} style={{ padding: "6px 10px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 11 }}>{copied === "payload" ? "✓" : "Copy"}</button>
              </div>
              <pre style={{ fontSize: 12, whiteSpace: "pre-wrap", wordBreak: "break-word", marginTop: 8, background: "#f8fafc", padding: 10, borderRadius: 10 }}>{JSON.stringify(decoded.payload, null, 2)}</pre>
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13 }}>
            <div style={{ fontWeight: 700 }}>Key Claims:</div>
            <div style={{ marginTop: 8, lineHeight: 1.8 }}>
              <div><b>Subject (sub):</b> {decoded.payload.sub || "—"}</div>
              <div><b>Name:</b> {decoded.payload.name || "—"}</div>
              <div><b>Issued At (iat):</b> {formatTime(decoded.payload.iat)}</div>
              <div><b>Expires (exp):</b> {formatTime(decoded.payload.exp)}</div>
              <div><b>Issuer (iss):</b> {decoded.payload.iss || "—"}</div>
              <div><b>Audience (aud):</b> {decoded.payload.aud || "—"}</div>
            </div>
          </div>

          <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
            ⚠️ <b>Signature not verified.</b> This tool only decodes. To verify, you need the secret key on your server. Never share real production JWTs publicly.
          </div>
        </>
      )}
    </main>
  );
}
