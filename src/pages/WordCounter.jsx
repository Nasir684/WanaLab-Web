import { useState, useMemo } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const wordsArr = text.trim() ? text.trim().split(/\s+/) : [];
    const words = wordsArr.length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length || (text.trim() ? 1 : 0);
    const lines = text ? text.split("\n").length : 0;
    const readingMin = words / 200;
    const readingSec = Math.round(readingMin * 60);
    const speakingMin = words / 130;
    const avgWordLen = words ? (charsNoSpaces / words).toFixed(1) : 0;
    const unique = new Set(wordsArr.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, "")).filter(Boolean)).size;
    const longest = wordsArr.reduce((a, b) => (b.length > a.length ? b : a), "");
    const freq = {};
    wordsArr.forEach((w) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length > 2) freq[clean] = (freq[clean] || 0) + 1;
    });
    const topWords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return { chars, charsNoSpaces, words, sentences, paragraphs, lines, readingMin, readingSec, speakingMin, avgWordLen, unique, longest, topWords };
  }, [text]);

  const sample = "Paste your essay, blog post, caption, or assignment here to count words instantly. WanaLab Word Counter also shows reading time, sentences, and most used words — all in your browser, 100% private.";

  function copyStats() {
    const s = `Words: ${stats.words} | Characters: ${stats.chars} | Sentences: ${stats.sentences} | Reading time: ${stats.readingMin < 1 ? stats.readingSec + " sec" : stats.readingMin.toFixed(1) + " min"}`;
    navigator.clipboard.writeText(s).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const cards = [
    { label: "Words", value: stats.words, color: "#0f172a" },
    { label: "Characters", value: stats.chars, color: "#6366f1" },
    { label: "Characters (no spaces)", value: stats.charsNoSpaces, color: "#0ea5e9" },
    { label: "Sentences", value: stats.sentences, color: "#10b981" },
    { label: "Paragraphs", value: stats.paragraphs, color: "#f59e0b" },
    { label: "Lines", value: stats.lines, color: "#ec4899" },
    { label: "Unique Words", value: stats.unique, color: "#8b5cf6" },
    { label: "Avg Word Length", value: stats.avgWordLen, color: "#ef4444" },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔤 Word Counter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Count words, characters, sentences, paragraphs + reading time instantly. For essays, blogs, captions, assignments. Browser-only, 100% private.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10, marginTop: 20 }}>
        {cards.map((c) => (
          <div key={c.label} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", fontSize: 13 }}>
        <span>📖 Reading time: <b>{stats.readingMin < 1 ? `${stats.readingSec} sec` : `${stats.readingMin.toFixed(1)} min`}</b></span>
        <span>🗣️ Speaking: <b>{stats.speakingMin.toFixed(1)} min</b></span>
        <span>🏆 Longest word: <b>{stats.longest || "-"}</b></span>
        <button onClick={copyStats} style={{ marginLeft: "auto", padding: "10px 16px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy Stats"}</button>
      </div>

      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here..." style={{ width: "100%", minHeight: 260, marginTop: 12, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 15, lineHeight: 1.7 }} />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
        <button onClick={() => setText(sample)} style={{ padding: "10px 16px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample Text</button>
        <button onClick={() => setText("")} style={{ padding: "10px 16px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
        <button onClick={() => setText(text.toUpperCase())} style={{ padding: "10px 16px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>UPPER</button>
        <button onClick={() => setText(text.toLowerCase())} style={{ padding: "10px 16px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>lower</button>
      </div>

      {stats.topWords.length > 0 && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Most Used Words:</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
            {stats.topWords.map(([w, c]) => (
              <span key={w} style={{ padding: "6px 12px", borderRadius: 999, background: "#f1f5f9", fontSize: 13 }}><b>{w}</b> × {c}</span>
            ))}
          </div>
        </div>
      )}
    </main>
  );
      }
