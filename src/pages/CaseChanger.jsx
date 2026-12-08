import { useState, useMemo } from "react";

export default function CaseChanger() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  function toTitle(s) {
    return s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }
  function toSentence(s) {
    return s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  }
  function toCamel(s) {
    return s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^[A-Z]/, (c) => c.toLowerCase());
  }
  function toPascal(s) {
    const c = toCamel(s);
    return c.charAt(0).toUpperCase() + c.slice(1);
  }
  function toSnake(s) {
    return s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }
  function toKebab(s) {
    return s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function toAlternating(s) {
    let out = "", upper = true;
    for (const ch of s) {
      if (/[a-zA-Z]/.test(ch)) { out += upper ? ch.toUpperCase() : ch.toLowerCase(); upper = !upper; } else out += ch;
    }
    return out;
  }
  function toInverse(s) {
    return s.split("").map((c) => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join("");
  }

  const cases = useMemo(() => [
    { key: "upper", label: "UPPER CASE", value: text.toUpperCase(), desc: "HELLO WORLD" },
    { key: "lower", label: "lower case", value: text.toLowerCase(), desc: "hello world" },
    { key: "title", label: "Title Case", value: toTitle(text), desc: "Hello World" },
    { key: "sentence", label: "Sentence case", value: toSentence(text), desc: "Hello world. This is it." },
    { key: "camel", label: "camelCase", value: toCamel(text), desc: "helloWorld" },
    { key: "pascal", label: "PascalCase", value: toPascal(text), desc: "HelloWorld" },
    { key: "snake", label: "snake_case", value: toSnake(text), desc: "hello_world" },
    { key: "kebab", label: "kebab-case", value: toKebab(text), desc: "hello-world" },
    { key: "alternating", label: "aLtErNaTiNg", value: toAlternating(text), desc: "hElLo WoRlD" },
    { key: "inverse", label: "InVeRsE", value: toInverse(text), desc: "hELLO wORLD" },
  ], [text]);

  function copyValue(v) {
    navigator.clipboard.writeText(v).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  }

  function applyCase(key) {
    const found = cases.find((c) => c.key === key);
    if (found) setText(found.value);
  }

  const sample = "hello world, this is WanaLab case changer. try it now!";

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔠 Case Changer</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Convert text to UPPER, lower, Title, Sentence, camelCase, snake_case, kebab-case + more. Copy any version in one click. Browser-only, 100% private.</p>

      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here..." style={{ width: "100%", minHeight: 160, marginTop: 20, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 15, lineHeight: 1.7 }} />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10, fontSize: 13, alignItems: "center" }}>
        <span><b>{text.length}</b> chars • <b>{text.trim() ? text.trim().split(/\s+/).length : 0}</b> words</span>
        <button onClick={() => setText(sample)} style={{ marginLeft: "auto", padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample</button>
        <button onClick={() => setText("")} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        {cases.slice(0, 4).map((c) => (
          <button key={c.key} onClick={() => applyCase(c.key)} style={{ flex: "1 1 120px", padding: 12, borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, fontSize: 13 }}>{c.label}</button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {cases.map((c) => (
          <div key={c.key} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{c.label} <span style={{ fontWeight: 400, color: "#999", fontSize: 11 }}>e.g. {c.desc}</span></div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => applyCase(c.key)} style={{ padding: "6px 10px", borderRadius: 8, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Use This ↓</button>
                <button onClick={() => copyValue(c.value)} style={{ padding: "6px 10px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied" : "Copy"}</button>
              </div>
            </div>
            <div style={{ marginTop: 8, padding: 12, background: "#f8fafc", borderRadius: 10, fontSize: 14, minHeight: 20, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{c.value || <span style={{ color: "#aaa" }}>Result will appear here...</span>}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
