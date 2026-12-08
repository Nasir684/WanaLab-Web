import { useState, useMemo } from "react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b");
  const [flags, setFlags] = useState({ g: true, i: false, m: true });
  const [testText, setTestText] = useState("Contact us: nasir@wanalab.org or support@gmail.com\nCall +92 300 1234567\nVisit https://wanalab.org for tools.");
  const [copied, setCopied] = useState(false);

  const flagStr = (flags.g ? "g" : "") + (flags.i ? "i" : "") + (flags.m ? "m" : "");

  const { matches, error, highlighted } = useMemo(() => {
    if (!pattern) return { matches: [], error: "", highlighted: testText };
    try {
      const re = new RegExp(pattern, flagStr);
      const all = [...testText.matchAll(new RegExp(pattern, flagStr.includes("g") ? flagStr : flagStr + "g"))];
      const matches = all.map((m) => ({ full: m[0], index: m.index, groups: m.slice(1) }));
      let highlighted = "";
      let last = 0;
      const sorted = [...matches].sort((a, b) => a.index - b.index);
      for (const m of sorted) {
        highlighted += testText.slice(last, m.index) + `[[${m.full}]]`;
        last = m.index + m.full.length;
      }
      highlighted += testText.slice(last);
      return { matches, error: "", highlighted };
    } catch (e) {
      return { matches: [], error: e.message, highlighted: testText };
    }
  }, [pattern, flagStr, testText]);

  const PRESETS = [
    { label: "📧 Email", pattern: "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b" },
    { label: "🔗 URL", pattern: "https?://[^\\s]+" },
    { label: "📞 Phone PK", pattern: "\\+92\\s?\\d{3}\\s?\\d{7}" },
    { label: "📅 Date", pattern: "\\b\\d{4}-\\d{2}-\\d{2}\\b" },
    { label: "🔢 Numbers", pattern: "\\d+" },
    { label: "#️⃣ Hashtags", pattern: "#\\w+" },
    { label: "🔑 Password 8+", pattern: "^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d).{8,}$" },
  ];

  function renderHighlighted() {
    const parts = highlighted.split(/(\[\[.*?\]\])/g);
    return parts.map((p, i) => {
      if (p.startsWith("[[") && p.endsWith("]]")) {
        return <mark key={i} style={{ background: "#fde68a", padding: "0 2px", borderRadius: 4, fontWeight: 700 }}>{p.slice(2, -2)}</mark>;
      }
      return <span key={i}>{p}</span>;
    });
  }

  function copyMatches() {
    if (!matches.length) return;
    navigator.clipboard.writeText(matches.map((m) => m.full).join("\n")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>.* Regex Tester</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Test regular expressions live. See matches highlighted, groups, and copy results. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 20 }}>
        {PRESETS.map((p) => (
          <button key={p.label} onClick={() => setPattern(p.pattern)} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>{p.label}</button>
        ))}
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Regular Expression:
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          <span style={{ padding: "12px 0 12px 12px", fontSize: 18, color: "#888" }}>/</span>
          <input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. \d+ or [a-z]+" style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #e2e8f0", fontFamily: "monospace", fontSize: 14 }} />
          <span style={{ padding: "12px 12px 12px 0", fontSize: 18, color: "#888" }}>/ {flagStr}</span>
        </div>
      </label>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10, fontSize: 13 }}>
        <label style={{ padding: "8px 12px", background: flags.g ? "#000" : "#fff", color: flags.g ? "#fff" : "#000", borderRadius: 10, border: "1px solid #e2e8f0" }}><input type="checkbox" checked={flags.g} onChange={(e) => setFlags({ ...flags, g: e.target.checked })} /> g — Global (all matches)</label>
        <label style={{ padding: "8px 12px", background: flags.i ? "#000" : "#fff", color: flags.i ? "#fff" : "#000", borderRadius: 10, border: "1px solid #e2e8f0" }}><input type="checkbox" checked={flags.i} onChange={(e) => setFlags({ ...flags, i: e.target.checked })} /> i — Case-insensitive</label>
        <label style={{ padding: "8px 12px", background: flags.m ? "#000" : "#fff", color: flags.m ? "#fff" : "#000", borderRadius: 10, border: "1px solid #e2e8f0" }}><input type="checkbox" checked={flags.m} onChange={(e) => setFlags({ ...flags, m: e.target.checked })} /> m — Multiline</label>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Test Text:
        <textarea value={testText} onChange={(e) => setTestText(e.target.value)} style={{ width: "100%", minHeight: 120, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
      </label>

      {error ? (
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 13, color: "#dc2626" }}>❌ Invalid Regex: {error}</div>
      ) : (
        <>
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, fontWeight: 700 }}>✅ {matches.length} match{matches.length !== 1 ? "es" : ""} found {matches.length > 0 && <button onClick={copyMatches} style={{ float: "right", padding: "6px 10px", borderRadius: 8, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Matches"}</button>}</div>
          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#888" }}>HIGHLIGHTED RESULT:</div>
            <div style={{ fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-wrap", wordBreak: "break-word", marginTop: 8 }}>{renderHighlighted()}</div>
          </div>
          {matches.length > 0 && (
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>MATCH DETAILS:</div>
              {matches.slice(0, 20).map((m, i) => (
                <div key={i} style={{ fontSize: 13, padding: "8px 0", borderBottom: "1px solid #f8fafc", fontFamily: "monospace" }}>#{i + 1} at {m.index}: <b>{m.full}</b> {m.groups.length > 0 && m.groups.some(Boolean) && <span style={{ color: "#6366f1" }}> Groups: [{m.groups.join(", ")}]</span>}</div>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
