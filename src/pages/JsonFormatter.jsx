import { useState } from "react";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(null);
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);

  const sample = '{\n  "name": "WanaLab",\n  "founder": "Nasir Khan",\n  "location": "Wana, South Waziristan",\n  "tools": 61,\n  "free": true,\n  "categories": ["Image", "Text", "Dev", "Daily", "PDF", "Social"]\n}';

  function formatJson() {
    if (!input.trim()) { setError("Paste JSON first."); setIsValid(false); return; }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError(""); setIsValid(true);
    } catch (e) {
      setError("Invalid JSON: " + e.message);
      setIsValid(false); setOutput("");
    }
  }

  function minify() {
    if (!input.trim()) { setError("Paste JSON first."); return; }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError(""); setIsValid(true);
    } catch (e) { setError("Invalid JSON: " + e.message); setIsValid(false); }
  }

  function validateOnly() {
    if (!input.trim()) { setError("Paste JSON first."); setIsValid(false); return; }
    try {
      JSON.parse(input);
      setError(""); setIsValid(true); setOutput("✅ Valid JSON!");
    } catch (e) { setError("❌ Invalid JSON: " + e.message); setIsValid(false); setOutput(""); }
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function downloadJson() {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "formatted.json"; a.click();
  }

  function getStats() {
    if (!output || output.startsWith("✅")) return null;
    try {
      const parsed = JSON.parse(input);
      const keys = Array.isArray(parsed) ? parsed.length + " items" : Object.keys(parsed).length + " keys";
      return `${keys} • ${output.length} chars`;
    } catch { return null; }
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>{"{}"} JSON Formatter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Pretty print, validate & minify JSON. Fix errors, copy or download. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample JSON</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); setIsValid(null); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
        <label style={{ marginLeft: "auto", fontSize: 13 }}>Indent:
          <select value={indent} onChange={(e) => setIndent(parseInt(e.target.value))} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
            <option value={2}>2 spaces</option><option value={4}>4 spaces</option><option value={0}>Tab</option>
          </select>
        </label>
      </div>

      <textarea value={input} onChange={(e) => { setInput(e.target.value); setIsValid(null); }} placeholder='Paste JSON here... e.g. {"name":"WanaLab","tools":61}' style={{ width: "100%", minHeight: 180, marginTop: 12, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, fontFamily: "monospace", lineHeight: 1.6 }} />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        <button onClick={formatJson} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>✨ Format / Beautify</button>
        <button onClick={minify} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>🗜️ Minify</button>
        <button onClick={validateOnly} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>✅ Validate</button>
      </div>

      {isValid === true && !error && <p style={{ color: "green", fontSize: 13, fontWeight: 700 }}>✅ Valid JSON {getStats() ? `• ${getStats()}` : ""}</p>}
      {error && <p style={{ color: "red", fontSize: 13, background: "#fef2f2", padding: 12, borderRadius: 10 }}>{error}</p>}

      {output && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>OUTPUT</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
              <button onClick={downloadJson} style={{ padding: "8px 12px", borderRadius: 8, background: "#f59e0b", color: "#fff", fontWeight: 700, fontSize: 12 }}>⬇ Download .json</button>
            </div>
          </div>
          <pre style={{ color: "#e2e8f0", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word", marginTop: 12, maxHeight: 400, overflow: "auto" }}>{output}</pre>
        </div>
      )}
    </main>
  );
}
