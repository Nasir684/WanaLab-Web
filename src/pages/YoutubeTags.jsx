import { useState } from "react";

function extractId(input) {
  const s = input.trim();
  if (!s) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/|v\/)([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  return null;
}

const STOP = new Set(["the","a","an","and","or","of","to","in","on","for","with","is","are","how","what","why","when","best","new","top","2026","2025"]);

function makeTags(text) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
  const uniq = [...new Set(words)];
  const phrases = [];
  for (let i = 0; i < uniq.length - 1; i++) phrases.push(`${uniq[i]} ${uniq[i+1]}`);
  const all = [...new Set([...uniq, ...phrases])];
  return all.slice(0, 30);
}

export default function YoutubeTags() {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [videoId, setVideoId] = useState("");
  const [author, setAuthor] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function onFetch() {
    const id = extractId(url);
    if (!id && !title.trim()) { setError("Paste a YouTube URL or type a video title below."); return; }
    setError("");
    if (id) {
      setVideoId(id); setLoading(true);
      try {
        const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
        if (r.ok) {
          const d = await r.json();
          setTitle(d.title); setAuthor(d.author_name);
          setTags(makeTags(d.title));
        } else { setError("Could not fetch video title. Type the title manually below."); }
      } catch { setError("Could not fetch video. Type the title manually below."); }
      finally { setLoading(false); }
    } else {
      setTags(makeTags(title + " " + desc));
    }
  }

  function onGenerate() {
    if (!title.trim()) { setError("Enter a video title first."); return; }
    setError(""); setTags(makeTags(title + " " + desc));
  }

  function copyText(t, label) {
    if (navigator.clipboard) navigator.clipboard.writeText(t);
    setCopied(label); setTimeout(() => setCopied(""), 2000);
  }

  const tagsComma = tags.join(", ");
  const tagsHash = tags.map((t) => "#" + t.replace(/\s+/g, "")).join(" ");
  const tagsLines = tags.join("\n");

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🏷️ YouTube Tags Extractor</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Paste a YouTube link to get its title + SEO tags. Or type any title to generate tags. Free, no API key.</p>
      <p style={{ fontSize: 12, color: "#888" }}>Note: YouTube does not publicly expose a video&apos;s real tags. We fetch the real title + channel, then generate SEO tags from it.</p>

      <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
        <input value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") onFetch(); }} placeholder="Paste YouTube link — youtube.com/watch?v=... / youtu.be/... / Shorts..." style={{ flex: "1 1 240px", minWidth: 0, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0" }} />
        <button onClick={onFetch} disabled={loading} style={{ flex: "1 1 140px", padding: "14px 20px", borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "..." : "Get Tags →"}</button>
      </div>

      <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Or generate from title:</div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Video title — e.g. Best Places to Visit in Dubai 2026" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", marginBottom: 8 }} />
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Video description (optional) — helps generate better tags" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", minHeight: 70 }} />
        <button onClick={onGenerate} style={{ marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#ef4444", color: "#fff", fontWeight: 700 }}>Generate Tags</button>
      </div>

      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}
      {copied && <p style={{ color: "green", fontSize: 13 }}>✅ Copied {copied}!</p>}

      {title && (
        <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{title}</div>
          <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{author ? `Channel: ${author} • ` : ""}{videoId ? `Video ID: ${videoId}` : "Custom title"}</div>
          {videoId && <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="Thumbnail" style={{ width: "100%", maxWidth: 320, borderRadius: 12, marginTop: 10 }} />}
        </div>
      )}

      {tags.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Tags ({tags.length})</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tags.map((t) => (
              <button key={t} onClick={() => copyText(t, t)} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 13, background: "#fff", border: "1px solid #e2e8f0", cursor: "pointer" }}>#{t}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
            <button onClick={() => copyText(tagsComma, "comma tags")} style={{ flex: "1 1 140px", padding: 12, borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700 }}>📋 Copy Comma Tags</button>
            <button onClick={() => copyText(tagsHash, "hashtags")} style={{ flex: "1 1 140px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>#️⃣ Copy Hashtags</button>
            <button onClick={() => copyText(tagsLines, "line tags")} style={{ flex: "1 1 140px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>📄 Copy One Per Line</button>
          </div>
          <div style={{ marginTop: 12, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, fontSize: 13, wordBreak: "break-all" }}>{tagsComma}</div>
          <div style={{ marginTop: 8, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, fontSize: 13, wordBreak: "break-all" }}>{tagsHash}</div>
        </>
      )}
    </main>
  );
          }
