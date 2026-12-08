import { useState } from "react";

export default function CSSFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indentSize, setIndentSize] = useState(2);
  const [copied, setCopied] = useState(false);

  const SAMPLE = `.header{background:#0f172a;color:white;padding:20px;margin:0 auto}.header h1{font-size:32px;font-weight:700}.btn{background:#6366f1;color:#fff;padding:12px 20px;border-radius:10px}.btn:hover{background:#4f46e5}`;

  function formatCSS(css) {
    let clean = css.replace(/\/\*([\s\S]*?)\*\//g, "/*$1*/");
    clean = clean.replace(/\s*{\s*/g, " {\n").replace(/;\s*/g, ";\n").replace(/\s*}\s*/g, "\n}\n");
    const lines = clean.split("\n").map((l) => l.trim()).filter(Boolean);
    let indent = 0;
    const out = [];
    const pad = " ".repeat(indentSize);
    for (let line of lines) {
      if (line.startsWith("}")) indent = Math.max(0, indent - 1);
      out.push(pad.repeat(indent) + line);
      if (line.endsWith("{")) indent++;
    }
    return out.join("\n").replace(/}\n/g, "}\n\n").trim();
  }

  function minifyCSS(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*([{}:;,>~+])\s*/g, "$1").replace(/\s+/g, " ").replace(/;}/g, "}").trim();
  }

  function run(mode) {
    if (!input.trim()) { setOutput(""); return; }
    setOutput(mode === "minify" ? minifyCSS(input) : formatCSS(input));
    setCopied(false);
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>💅 CSS Formatter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Beautify messy CSS or minify it. Proper indentation, one rule per line. Paste minified CSS, get clean CSS. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(SAMPLE)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample CSS</button>
        <button onClick={() => { setInput(""); setOutput(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Paste messy / minified CSS:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder=".header{background:#000;color:#fff}" style={{ width: "100%", minHeight: 160, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, lineHeight: 1.6, fontFamily: "monospace" }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
        <label style={{ fontSize: 13 }}>Indent:
          <select value={indentSize} onChange={(e) => setIndentSize(parseInt(e.target.value))} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
            <option value={2}>2 spaces</option><option value={4}>4 spaces</option>
          </select>
        </label>
        <button onClick={() => run("format")} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>✨ Format CSS →</button>
        <button onClick={() => run("minify")} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>🗜️ Minify CSS</button>
      </div>

      {output && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Result: {output.length} chars</span>
            <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
          </div>
          <pre style={{ marginTop: 10, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13, lineHeight: 1.6, background: "#f8fafc", whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "monospace" }}>{output}</pre>
        </div>
      )}
    </main>
  );
}
