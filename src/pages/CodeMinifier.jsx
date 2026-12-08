import { useState } from "react";

export default function CodeMinifier() {
  const [input, setInput] = useState("");
  const [type, setType] = useState("css");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState(null);
  const [copied, setCopied] = useState(false);

  const SAMPLES = {
    css: `/* Header styles */\n.header {\n  background: #0f172a;\n  color: white;\n  padding: 20px;\n  margin: 0 auto;\n}\n\n.header h1 {\n  font-size: 32px;\n  font-weight: 700;\n}`,
    js: `// Greet user\nfunction greet(name) {\n  const message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\ngreet("Wana");`,
    html: `<!-- Page -->\n<div class="container">\n  <h1>  Hello Wana  </h1>\n  <p>  Welcome to WanaLab  </p>\n</div>`,
  };

  function minifyCSS(code) {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s*([{}:;,>~+])\s*/g, "$1")
      .replace(/\s+/g, " ")
      .replace(/;}/g, "}")
      .trim();
  }

  function minifyJS(code) {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "")
      .replace(/\s*([{}();,=+\-*/<>!&|?:])\s*/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function minifyHTML(code) {
    return code
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/>\s+</g, "><")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function run() {
    if (!input.trim()) { setOutput(""); setStats(null); return; }
    let out = "";
    if (type === "css") out = minifyCSS(input);
    else if (type === "js") out = minifyJS(input);
    else out = minifyHTML(input);
    setOutput(out);
    const before = new Blob([input]).size;
    const after = new Blob([out]).size;
    setStats({ before, after, saved: before - after, percent: before ? Math.round(((before - after) / before) * 100) : 0 });
    setCopied(false);
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function download() {
    if (!output) return;
    const ext = type === "css" ? "css" : type === "js" ? "js" : "html";
    const blob = new Blob([output], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `minified.${ext}`;
    a.click();
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🗜️ Code Minifier</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Minify HTML, CSS, JavaScript. Remove comments, spaces, newlines. Smaller files = faster website. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(SAMPLES[type])} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample {type.toUpperCase()}</button>
        <button onClick={() => { setInput(""); setOutput(""); setStats(null); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        {[
          { key: "css", label: "CSS" },
          { key: "js", label: "JavaScript" },
          { key: "html", label: "HTML" },
        ].map((t) => (
          <button key={t.key} onClick={() => { setType(t.key); setInput(SAMPLES[t.key]); setOutput(""); setStats(null); }} style={{ flex: 1, padding: 12, borderRadius: 10, background: type === t.key ? "#000" : "#fff", color: type === t.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>{t.label}</button>
        ))}
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Paste your {type.toUpperCase()} code:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Paste ${type.toUpperCase()} code here...`} style={{ width: "100%", minHeight: 180, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, lineHeight: 1.6, fontFamily: "monospace" }} />
      </label>

      <button onClick={run} style={{ width: "100%", marginTop: 12, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Minify {type.toUpperCase()} →</button>

      {stats && (
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 13 }}>
          ✅ Before: <b>{stats.before} bytes</b> • After: <b>{stats.after} bytes</b> • Saved: <b>{stats.saved} bytes ({stats.percent}%)</b>
        </div>
      )}

      {output && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Minified {type.toUpperCase()}:</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
              <button onClick={download} style={{ padding: "8px 12px", borderRadius: 8, background: "#f59e0b", color: "#fff", fontWeight: 700, fontSize: 12 }}>⬇ Download</button>
            </div>
          </div>
          <textarea value={output} readOnly style={{ width: "100%", minHeight: 150, marginTop: 10, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13, lineHeight: 1.6, background: "#f8fafc", fontFamily: "monospace" }} />
        </div>
      )}
    </main>
  );
}
