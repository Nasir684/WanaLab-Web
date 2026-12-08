import { useState } from "react";

export default function DuplicateRemover() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("lines");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimSpaces, setTrimSpaces] = useState(true);
  const [ignoreEmpty, setIgnoreEmpty] = useState(true);
  const [stats, setStats] = useState(null);
  const [copied, setCopied] = useState(false);

  function removeDuplicates() {
    if (!input.trim()) { setOutput(""); setStats(null); return; }
    let parts;
    let joiner;
    if (mode === "lines") { parts = input.split("\n"); joiner = "\n"; }
    else if (mode === "words") { parts = input.split(/\s+/); joiner = " "; }
    else if (mode === "sentences") { parts = input.split(/(?<=[.!?])\s+/); joiner = " "; }
    else { parts = input.split(","); joiner = ", "; }

    const seen = new Set();
    const unique = [];
    let removed = 0;
    for (let p of parts) {
      let key = p;
      if (trimSpaces) key = key.trim();
      if (ignoreEmpty && !key) continue;
      const check = caseSensitive ? key : key.toLowerCase();
      if (seen.has(check)) { removed++; continue; }
      seen.add(check);
      unique.push(trimSpaces ? key : p);
    }
    const out = unique.join(joiner);
    setOutput(out);
    setStats({ before: parts.filter((p) => !(ignoreEmpty && !p.trim())).length, after: unique.length, removed });
    setCopied(false);
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function downloadTxt() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cleaned.txt"; a.click();
  }

  const sample = "apple\nbanana\nApple\nbanana\nmango\napple\n\norange\nmango";

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🧹 Duplicate Remover</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Remove duplicate lines, words, sentences or comma items. Clean lists, emails, tags in one click. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample List</button>
        <button onClick={() => { setInput(""); setOutput(""); setStats(null); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Input — Paste your list:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={"Paste list here, one per line...\napple\nbanana\napple\nmango"} style={{ width: "100%", minHeight: 180, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
      </label>

      <div style={{ marginTop: 12, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Remove duplicates by:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          {[
            { key: "lines", label: "Lines (one per line)" },
            { key: "words", label: "Words" },
            { key: "sentences", label: "Sentences" },
            { key: "comma", label: "Comma items" },
          ].map((m) => (
            <button key={m.key} onClick={() => setMode(m.key)} style={{ padding: "10px 12px", borderRadius: 10, background: mode === m.key ? "#000" : "#fff", color: mode === m.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>{m.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12, fontSize: 13 }}>
          <label><input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} /> Case sensitive (Apple ≠ apple)</label>
          <label><input type="checkbox" checked={trimSpaces} onChange={(e) => setTrimSpaces(e.target.checked)} /> Trim spaces</label>
          <label><input type="checkbox" checked={ignoreEmpty} onChange={(e) => setIgnoreEmpty(e.target.checked)} /> Ignore empty lines</label>
        </div>
        <button onClick={removeDuplicates} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Remove Duplicates →</button>
      </div>

      {stats && (
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 13 }}>
          ✅ Before: <b>{stats.before}</b> • After: <b>{stats.after}</b> • Removed: <b>{stats.removed} duplicates</b>
        </div>
      )}

      {output && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Cleaned Result:</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
              <button onClick={downloadTxt} style={{ padding: "8px 12px", borderRadius: 8, background: "#f59e0b", color: "#fff", fontWeight: 700, fontSize: 12 }}>⬇ .txt</button>
            </div>
          </div>
          <textarea value={output} readOnly style={{ width: "100%", minHeight: 150, marginTop: 10, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 14, lineHeight: 1.6, background: "#f8fafc" }} />
        </div>
      )}
    </main>
  );
    }
