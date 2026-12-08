import { useState, useMemo } from "react";

function diffWords(a, b) {
  const aWords = a.split(/(\s+)/);
  const bWords = b.split(/(\s+)/);
  const aSet = new Set(aWords.filter((w) => w.trim()));
  const bSet = new Set(bWords.filter((w) => w.trim()));
  const onlyA = aWords.filter((w) => w.trim() && !bSet.has(w));
  const onlyB = bWords.filter((w) => w.trim() && !aSet.has(w));
  const common = [...aSet].filter((w) => bSet.has(w));
  return { onlyA, onlyB, common, aWords, bWords };
}

export default function TextDifference() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [showDiff, setShowDiff] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!textA && !textB) return null;
    const d = diffWords(textA, textB);
    const total = new Set([...textA.split(/\s+/), ...textB.split(/\s+/)].filter(Boolean)).size;
    const similarity = total ? Math.round((d.common.length / total) * 100) : 0;
    const wordsA = textA.trim() ? textA.trim().split(/\s+/).length : 0;
    const wordsB = textB.trim() ? textB.trim().split(/\s+/).length : 0;
    return { ...d, similarity, wordsA, wordsB, total };
  }, [textA, textB]);

  function renderWithHighlight(text, otherSet, color) {
    const parts = text.split(/(\s+)/);
    return parts.map((p, i) => {
      if (!p.trim()) return <span key={i}>{p}</span>;
      const isUnique = !otherSet.has(p);
      return <span key={i} style={isUnique ? { background: color, padding: "1px 3px", borderRadius: 4, fontWeight: 700 } : {}}>{p}</span>;
    });
  }

  function copyDiff() {
    if (!result) return;
    const s = `Similarity: ${result.similarity}%\nOnly in Text A (${result.onlyA.length}): ${[...new Set(result.onlyA)].join(", ")}\nOnly in Text B (${result.onlyB.length}): ${[...new Set(result.onlyB)].join(", ")}`;
    navigator.clipboard.writeText(s).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const sampleA = "WanaLab is a free tools website from Wana, South Waziristan. It offers 61 tools for everyone.";
  const sampleB = "WanaLab is a free tools website from Wana. It offers 61 free tools for students and creators.";

  const bSet = useMemo(() => new Set(textB.split(/\s+/).filter((w) => w.trim())), [textB]);
  const aSet = useMemo(() => new Set(textA.split(/\s+/).filter((w) => w.trim())), [textA]);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📊 Text Difference</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Compare two texts side by side. See added, removed, similarity % — perfect for essays, assignments, plagiarism check. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => { setTextA(sampleA); setTextB(sampleB); setShowDiff(true); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample Texts</button>
        <button onClick={() => { setTextA(""); setTextB(""); setShowDiff(false); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear Both</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Text A — Original</div>
          <textarea value={textA} onChange={(e) => { setTextA(e.target.value); setShowDiff(false); }} placeholder="Paste first text here..." style={{ width: "100%", minHeight: 170, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Text B — Changed</div>
          <textarea value={textB} onChange={(e) => { setTextB(e.target.value); setShowDiff(false); }} placeholder="Paste second text here..." style={{ width: "100%", minHeight: 170, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
        </div>
      </div>

      <button onClick={() => setShowDiff(true)} disabled={!textA.trim() && !textB.trim()} style={{ width: "100%", marginTop: 12, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Compare Texts →</button>

      {showDiff && result && (
        <>
          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800 }}>{result.similarity}% <span style={{ fontSize: 13, fontWeight: 400, color: "#666" }}>similar</span></div>
              <div style={{ fontSize: 13 }}>Text A: <b>{result.wordsA}</b> words • Text B: <b>{result.wordsB}</b> words • Common: <b>{result.common.length}</b> words</div>
              <button onClick={copyDiff} style={{ marginLeft: "auto", padding: "10px 14px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
            </div>
            <div style={{ height: 8, background: "#f1f5f9", borderRadius: 999, overflow: "hidden", marginTop: 10 }}><div style={{ width: `${result.similarity}%`, height: "100%", background: result.similarity > 80 ? "#10b981" : result.similarity > 50 ? "#f59e0b" : "#ef4444" }}></div></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10, fontSize: 12 }}>
              <span style={{ background: "#fecaca", padding: "4px 8px", borderRadius: 6 }}>🔴 Only in A</span>
              <span style={{ background: "#bbf7d0", padding: "4px 8px", borderRadius: 6 }}>🟢 Only in B</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Text A — <span style={{ color: "#ef4444" }}>Red = removed / changed</span></div>
              <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{renderWithHighlight(textA, bSet, "#fecaca")}</div>
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Text B — <span style={{ color: "#16a34a" }}>Green = added / changed</span></div>
              <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{renderWithHighlight(textB, aSet, "#bbf7d0")}</div>
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13 }}>
            <div><b>Only in Text A ({[...new Set(result.onlyA)].length}):</b> {[...new Set(result.onlyA)].join(", ") || "— none —"}</div>
            <div style={{ marginTop: 8 }}><b>Only in Text B ({[...new Set(result.onlyB)].length}):</b> {[...new Set(result.onlyB)].join(", ") || "— none —"}</div>
          </div>
        </>
      )}
    </main>
  );
        }
