import { useState, useEffect } from "react";

export default function SHA256Generator() {
  const [input, setInput] = useState("");
  const [hash, setHash] = useState("");
  const [uppercase, setUppercase] = useState(false);
  const [copied, setCopied] = useState("");
  const [history, setHistory] = useState([]);
  const [fileName, setFileName] = useState("");
  const [fileHash, setFileHash] = useState("");

  async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const buffer = await window.crypto.subtle.digest("SHA-256", data);
    const arr = Array.from(new Uint8Array(buffer));
    return arr.map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  useEffect(() => {
    if (!input) { setHash(""); return; }
    let cancelled = false;
    sha256(input).then((h) => { if (!cancelled) setHash(h); });
    return () => { cancelled = true; };
  }, [input]);

  const display = uppercase ? hash.toUpperCase() : hash;

  function copyValue(label, value) {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => { setCopied(label); setTimeout(() => setCopied(""), 2000); });
  }

  function addToHistory() {
    if (!input || !hash) return;
    setHistory((h) => [{ text: input.slice(0, 30), hash: display, time: new Date().toLocaleTimeString() }, ...h].slice(0, 10));
  }

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    setFileHash("Hashing...");
    const buffer = await file.arrayBuffer();
    const digest = await window.crypto.subtle.digest("SHA-256", buffer);
    const arr = Array.from(new Uint8Array(digest));
    setFileHash(arr.map((b) => b.toString(16).padStart(2, "0")).join(""));
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🛡️ SHA256 Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate SHA-256 hash instantly. Secure hashing for passwords, files, verification. Uses browser crypto API — 100% private, nothing sent to server.</p>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 20 }}>Enter text to hash:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type text... e.g. hello world" style={{ width: "100%", minHeight: 110, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
        <label style={{ fontSize: 13 }}><input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} /> UPPERCASE hash</label>
        <button onClick={() => setInput("hello world")} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Try "hello world"</button>
        <button onClick={() => setInput("")} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>Clear</button>
      </div>

      {hash && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>SHA-256 HASH • 64 chars • Live — updates as you type</span>
            <button onClick={() => { copyValue("main", display); addToHistory(); }} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied === "main" ? "✓ Copied!" : "📋 Copy Hash"}</button>
          </div>
          <div style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700, wordBreak: "break-all", marginTop: 10, fontFamily: "monospace" }}>{display}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 8 }}>Input: {input.length} chars • {new Blob([input]).size} bytes</div>
        </div>
      )}

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>📁 Hash a File (verify download integrity):</div>
        <input type="file" onChange={handleFile} style={{ marginTop: 10, fontSize: 13 }} />
        {fileName && <div style={{ fontSize: 12, marginTop: 10, wordBreak: "break-all" }}><b>{fileName}</b><br /><span style={{ fontFamily: "monospace" }}>{fileHash}</span><br /><button onClick={() => copyValue("file", fileHash)} style={{ marginTop: 6, padding: "6px 10px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 11 }}>{copied === "file" ? "✓ Copied!" : "Copy File Hash"}</button></div>}
        <div style={{ fontSize: 11, color: "#888", marginTop: 8 }}>File never leaves your browser. Hashed locally.</div>
      </div>

      {history.length > 0 && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Recent Hashes:</div>
          {history.map((h, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid #f8fafc", fontSize: 12 }}>
              <span style={{ fontFamily: "monospace", wordBreak: "break-all" }}>"{h.text}" → {h.hash}</span>
              <button onClick={() => copyValue(`h${i}`, h.hash)} style={{ padding: "6px 10px", borderRadius: 8, background: "#f1f5f9", fontWeight: 700, fontSize: 11 }}>{copied === `h${i}` ? "✓" : "Copy"}</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
        ✅ <b>SHA-256 is secure.</b> Unlike MD5, SHA-256 is safe for passwords (with salt), file verification, blockchain. Test: <code>hello world</code> → <code>b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9</code>
      </div>
    </main>
  );
}
