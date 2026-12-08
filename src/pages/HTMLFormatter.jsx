import { useState } from "react";

export default function HTMLFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indentSize, setIndentSize] = useState(2);
  const [copied, setCopied] = useState(false);

  const SAMPLE = `<div class="container"><header><h1>Hello Wana</h1><p>Welcome to WanaLab</p></header><main><ul><li>Tool 1</li><li>Tool 2</li></ul><img src="logo.png" alt="Logo"></main><footer><p>© 2026 WanaLab</p></footer></div>`;

  function formatHTML(html) {
    const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
    let result = html
      .replace(/<!--[\s\S]*?-->/g, (m) => `\n${m}\n`)
      .replace(/>\s+</g, ">\n<")
      .replace(/\n\s*\n/g, "\n")
      .trim();
    const lines = result.split("\n");
    let indent = 0;
    const out = [];
    for (let line of lines) {
      line = line.trim();
      if (!line) continue;
      const isClosing = /^<\//.test(line);
      const isSelfClosing = /\/>$/.test(line) || /<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)[\s>]/.test(line);
      const tagMatch = line.match(/^<([a-zA-Z][a-zA-Z0-9-]*)/);
      const isVoid = tagMatch && voidTags.has(tagMatch[1].toLowerCase());
      if (isClosing) indent = Math.max(0, indent - 1);
      out.push(" ".repeat(indent * indentSize) + line);
      const isOpenAndCloseSameLine = /^<[^>]+>.*<\/[^>]+>$/.test(line) || /^<[^>]+>[^<]*$/.test(line) && !/^<[^>]+>$/.test(line);
      const isSingleTag = /^<[^>]+>$/.test(line);
      if (isSingleTag && !isClosing && !isSelfClosing && !isVoid) indent++;
      else if (/^<[^>]+>/.test(line) && !isClosing && !isSelfClosing && !isVoid && !isOpenAndCloseSameLine && !/^<[^>]+>.*<\/[^>]+>$/.test(line)) {
        if (line.includes("</")) { /* inline */ } else indent++;
      }
      if (line.includes("</") && line.match(/<\/[^>]+>$/)) {
        // if line opened and closed, don't change indent
      }
    }
    return out.join("\n");
  }

  function run() {
    if (!input.trim()) { setOutput(""); return; }
    setOutput(formatHTML(input));
    setCopied(false);
  }

  function copyOut() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function download() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "formatted.html";
    a.click();
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📄 HTML Formatter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Beautify messy HTML. Proper indentation, clean structure, readable code. Paste minified HTML, get pretty HTML. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(SAMPLE)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample HTML</button>
        <button onClick={() => { setInput(""); setOutput(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Paste messy / minified HTML:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="<div><h1>Hello</h1><p>...</p></div>" style={{ width: "100%", minHeight: 160, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, lineHeight: 1.6, fontFamily: "monospace" }} />
      </label>

      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, fontSize: 13 }}>
        <label>Indent:
          <select value={indentSize} onChange={(e) => setIndentSize(parseInt(e.target.value))} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
            <option value={2}>2 spaces</option><option value={4}>4 spaces</option>
          </select>
        </label>
        <button onClick={run} style={{ flex: 1, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Format HTML →</button>
      </div>

      {output && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Formatted HTML:</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={copyOut} style={{ padding: "8px 12px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
              <button onClick={download} style={{ padding: "8px 12px", borderRadius: 8, background: "#f59e0b", color: "#fff", fontWeight: 700, fontSize: 12 }}>⬇ Download .html</button>
            </div>
          </div>
          <pre style={{ marginTop: 10, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13, lineHeight: 1.6, background: "#f8fafc", whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "monospace" }}>{output}</pre>
        </div>
      )}
    </main>
  );
}
