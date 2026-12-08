import { useState } from "react";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function encodeFull() {
    setError("");
    try { setOutput(encodeURIComponent(input)); setMode("Encoded (encodeURIComponent) — safe for query params"); }
    catch { setError("Encode failed."); }
  }
  function encodeUrl() {
    setError("");
    try { setOutput(encodeURI(input)); setMode("Encoded (encodeURI) — keeps : / ? & ="); }
    catch { setError("Encode failed."); }
  }
  function decode() {
    setError("");
    try { setOutput(decodeURIComponent(input)); setMode("Decoded"); }
    catch {
      try { setOutput(decodeURI(input)); setMode("Decoded"); }
      catch { setError("Invalid encoded URL. Check % signs — e.g. %20 is a space."); setOutput(""); }
    }
  }
  function auto() {
    if (!input.trim()) { setError("Enter URL or text first."); return; }
    if (input.includes("%")) decode(); else encodeFull();
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const sample = "https://wanalab.org/search?q=hello world & name=Nasir Khan";

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔗 URL Encoder</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Encode URL / decode URL instantly. Handles spaces, Urdu, emoji, &amp; = ? — perfect for links, WhatsApp, query params. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample URL</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
        <span style={{ marginLeft: "auto", fontSize: 13, color: "#888" }}>{input.length} chars in • {output.length} chars out</span>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Input — URL or Text:
        <textarea value={input} onChange={(e) => { setInput(e.target.value); setError(""); }} placeholder="Paste URL or text... e.g. https://example.com/?q=hello world" style={{ width: "100%", minHeight: 130, marginTop: 6, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, fontFamily: "monospace", lineHeight: 1.6 }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        <button onClick={encodeFull} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>🔒 Encode All</button>
        <button onClick={encodeUrl} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>🔗 Encode URL (keep / ? &amp;)</button>
        <button onClick={decode} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>🔓 Decode</button>
        <button onClick={auto} style={{ flex: "1 1 100px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⚡ Auto</button>
      </div>

      {error && <p style={{ color: "red", fontSize: 13, background: "#fef2f2", padding: 12, borderRadius: 10 }}>{error}</p>}

      {output && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>{mode}</span>
            <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
          </div>
          <div style={{ color: "#e2e8f0", fontSize: 14, lineHeight: 1.6, wordBreak: "break-all", marginTop: 12, fontFamily: "monospace" }}>{output}</div>
        </div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13, lineHeight: 1.7 }}>
        <div style={{ fontWeight: 700 }}>When to use which?</div>
        <div><b>Encode All:</b> For a value inside ?q=... — encodes / ? &amp; = too.</div>
        <div><b>Encode URL:</b> For a full link — keeps https:// and ? &amp; = working.</div>
        <div><b>Decode:</b> Turns %20 → space, %D9%88 → Urdu, etc.</div>
      </div>
    </main>
  );
}
