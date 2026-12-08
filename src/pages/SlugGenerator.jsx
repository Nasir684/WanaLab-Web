import { useState } from "react";

export default function SlugGenerator() {
  const [input, setInput] = useState("");
  const [separator, setSeparator] = useState("-");
  const [lowercase, setLowercase] = useState(true);
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [maxLength, setMaxLength] = useState(60);
  const [copied, setCopied] = useState(false);

  const STOP_WORDS = new Set(["a", "an", "the", "and", "or", "but", "of", "to", "in", "on", "for", "with", "is", "are", "was", "were", "be", "by", "at", "from", "as"]);

  function makeSlug(text, sep = separator) {
    let s = text.trim();
    if (lowercase) s = s.toLowerCase();
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    s = s.replace(/[^a-zA-Z0-9\s-]/g, "");
    let words = s.split(/\s+/).filter(Boolean);
    if (removeStopWords) words = words.filter((w) => !STOP_WORDS.has(w.toLowerCase()));
    let slug = words.join(sep);
    slug = slug.replace(new RegExp(`\\${sep}+`, "g"), sep).replace(new RegExp(`^\\${sep}|\\${sep}$`, "g"), "");
    if (slug.length > maxLength) slug = slug.slice(0, maxLength).replace(new RegExp(`\\${sep}[^\\${sep}]*$`), "");
    return slug;
  }

  const slug = makeSlug(input);
  const slugUnderscore = makeSlug(input, "_");
  const url = slug ? `https://wanalab.org/${slug}` : "";
  const titleCase = input.trim() ? input.trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ") : "";

  function copyValue(v) {
    if (!v) return;
    navigator.clipboard.writeText(v).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const sample = "Hello World! This is My First Blog Post in Wana";

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔤 Slug Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Turn any title into a clean URL slug. SEO-friendly, lowercase, no spaces. Perfect for blogs, YouTube, shops. Browser-only, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setInput(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample Title</button>
        <button onClick={() => setInput("")} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Blog Title / Text:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your blog title... e.g. Best Hotels in Dubai for Families" style={{ width: "100%", minHeight: 110, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 15, lineHeight: 1.6 }} />
      </label>

      <div style={{ marginTop: 12, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13, alignItems: "center" }}>
        <label>Separator:
          <select value={separator} onChange={(e) => setSeparator(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
            <option value="-">Hyphen - (SEO best)</option><option value="_">Underscore _</option>
          </select>
        </label>
        <label><input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} /> Lowercase</label>
        <label><input type="checkbox" checked={removeStopWords} onChange={(e) => setRemoveStopWords(e.target.checked)} /> Remove stop words (a, the, and...)</label>
        <label>Max length: {maxLength}
          <input type="range" min="20" max="100" value={maxLength} onChange={(e) => setMaxLength(parseInt(e.target.value))} style={{ marginLeft: 6 }} />
        </label>
      </div>

      {input.trim() && (
        <>
          <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>YOUR SLUG • {slug.length} chars</span>
              <button onClick={() => copyValue(slug)} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Slug"}</button>
            </div>
            <div style={{ color: "#e2e8f0", fontSize: 18, fontWeight: 700, wordBreak: "break-all", marginTop: 10, fontFamily: "monospace" }}>{slug || "—"}</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6, wordBreak: "break-all" }}>{url}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Underscore Version</div>
              <div style={{ fontSize: 14, marginTop: 6, wordBreak: "break-all", fontFamily: "monospace" }}>{slugUnderscore}</div>
              <button onClick={() => copyValue(slugUnderscore)} style={{ marginTop: 8, padding: "8px 12px", borderRadius: 8, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Copy</button>
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Title Case (for heading)</div>
              <div style={{ fontSize: 14, marginTop: 6 }}>{titleCase}</div>
              <button onClick={() => copyValue(titleCase)} style={{ marginTop: 8, padding: "8px 12px", borderRadius: 8, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Copy</button>
            </div>
          </div>
        </>
      )}
    </main>
  );
  }
