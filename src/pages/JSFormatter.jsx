import { useState } from "react";

export default function JSFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indentSize, setIndentSize] = useState(2);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const SAMPLE = `function greet(name){const message="Hello, "+name+"!";console.log(message);return message;}const user={name:"Nasir",city:"Wana",tools:61};if(user.tools>60){greet(user.name);}`;

  function formatJS(code) {
    let out = "";
    let indent = 0;
    let inStr = null;
    let inTemplate = false;
    let inComment = false;
    let inLineComment = false;
    const pad = " ".repeat(indentSize);
    for (let i = 0; i < code.length; i++) {
      const c = code[i];
      const next = code[i + 1] || "";
      const prev = code[i - 1] || "";
      if (inLineComment) {
        out += c;
        if (c === "\n") { inLineComment = false; out += pad.repeat(indent); }
        continue;
      }
      if (inComment) {
        out += c;
        if (c === "*" && next === "/") { out += next; i++; inComment = false; }
        continue;
      }
      if (inStr) {
        out += c;
        if (c === inStr && prev !== "\\") inStr = null;
        continue;
      }
      if (c === '"' || c === "'") { inStr = c; out += c; continue; }
      if (c === "`") { inTemplate = !inTemplate; out += c; continue; }
      if (inTemplate) { out += c; continue; }
      if (c === "/" && next === "/") { inLineComment = true; out += c; continue; }
      if (c === "/" && next === "*") { inComment = true; out += c; continue; }
      if (c === "{") { out += " {\n" + pad.repeat(++indent); continue; }
      if (c === "}") { indent = Math.max(0, indent - 1); out = out.replace(/\s+$/, "") + "\n" + pad.repeat(indent) + "}\n" + pad.repeat(indent); continue; }
      if (c === ";") { out += ";\n" + pad.repeat(indent); continue; }
      if (c === ",") { out += ", "; continue; }
      if (c === "\n" || c === "\r") continue;
      if (c === " " && out.endsWith(" ")) continue;
      out += c;
    }
    return out.replace(/\n\s*\n/g, "\n").replace(/^\s+|\s+$/g, "").replace(/([=+\-*/<>!&|?:])\s*/g, "$1 ").replace(/\s+([=+\-*/<>!&|?:])/g, " $1").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").trim();
  }

  function checkSyntax(code) {
    try { new Function(code); return ""; }
    catch (e) { return e.message; }
  }

  function run(mode) {
    if (!input.trim()) { setOutput(""); setError(""); return; }
    if (mode === "format") {
      setOutput(formatJS(input));
      setError(checkSyntax(input));
    } else {
      const min = input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/\s*([{}();,=+\-*/<>!&|?:])\s*/g, "$1").replace(/\s+/g, " ").trim();
      setOutput(min);
      setError("");
    }
    setCopied(false);
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>✨ JS Formatter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Beautify messy JavaScript. Proper indentation, readable code. Also minify. Syntax check included. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(SAMPLE)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample JS</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Paste messy / minified JavaScript:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="function greet(name){console.log(name)}" style={{ width: "100%", minHeight: 160, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, lineHeight: 1.6, fontFamily: "monospace" }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
        <label style={{ fontSize: 13 }}>Indent:
          <select value={indentSize} onChange={(e) => setIndentSize(parseInt(e.target.value))} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
            <option value={2}>2 spaces</option><option value={4}>4 spaces</option>
          </select>
        </label>
        <button onClick={() => run("format")} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>✨ Format JS →</button>
        <button onClick={() => run("minify")} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>🗜️ Minify JS</button>
      </div>

      {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, color: "#dc2626" }}>⚠️ Syntax warning: {error}</div>}
      {!error && output && <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, fontWeight: 700 }}>✅ Valid JavaScript syntax</div>}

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
