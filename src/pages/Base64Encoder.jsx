import { useState } from "react";

export default function Base64Encoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState("encode");
  const [copied, setCopied] = useState(false);

  function encodeText() {
    setError("");
    try {
      const encoded = btoa(unescape(encodeURIComponent(input)));
      setOutput(encoded); setMode("encode");
    } catch { setError("Encode failed. Try simpler text."); }
  }

  function decodeText() {
    setError("");
    try {
      const cleaned = input.trim().replace(/\s/g, "");
      const decoded = decodeURIComponent(escape(atob(cleaned)));
      setOutput(decoded); setMode("decode");
    } catch { setError("Invalid Base64. Check the input — Base64 only has A-Z, a-z, 0-9, +, /, =."); setOutput(""); }
  }

  function autoConvert() {
    if (!input.trim()) { setError("Enter text or Base64 first."); return; }
    // If input looks like Base64, decode, else encode
    const isB64 = /^[A-Za-z0-9+/=_\s\n\r]+$/.test(input.trim()) && input.trim().length % 4 === 0 && /[+/=]/.test(input);
    if (isB64) decodeText(); else encodeText();
  }

  function swap() {
    setInput(output); setOutput(input); setError("");
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function downloadTxt() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "base64.txt"; a.click();
  }

  const sample = "Hello WanaLab from Wana!";

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔐 Base64 Encoder</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Encode text to Base64 & decode Base64 to text instantly. Supports Urdu / emoji / any Unicode. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
        <span style={{ marginLeft: "auto", fontSize: 13, color: "#888" }}>{input.length} chars in • {output.length} chars out</span>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Input — Text or Base64:
        <textarea value={input} onChange={(e) => { setInput(e.target.value); setError(""); }} placeholder="Type text to encode, or paste Base64 to decode... e.g. SGVsbG8gV2FuYUxhYiE=" style={{ width: "100%", minHeight: 140, marginTop: 6, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, fontFamily: "monospace", lineHeight: 1.6 }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        <button onClick={encodeText} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>🔒 Encode → Base64</button>
        <button onClick={decodeText} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>🔓 Decode → Text</button>
        <button onClick={autoConvert} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⚡ Auto Detect</button>
      </div>

      {error && <p style={{ color: "red", fontSize: 13, background: "#fef2f2", padding: 12, borderRadius: 10 }}>{error}</p>}

      {output && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>{mode === "encode" ? "BASE64 OUTPUT" : "DECODED TEXT OUTPUT"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={swap} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>⇅ Swap</button>
              <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
              <button onClick={downloadTxt} style={{ padding: "8px 12px", borderRadius: 8, background: "#f59e0b", color: "#fff", fontWeight: 700, fontSize: 12 }}>⬇ .txt</button>
            </div>
          </div>
          <div style={{ color: "#e2e8f0", fontSize: 14, lineHeight: 1.6, wordBreak: "break-all", marginTop: 12, maxHeight: 300, overflow: "auto", fontFamily: "monospace" }}>{output}</div>
        </div>
      )}
    </main>
  );
}
