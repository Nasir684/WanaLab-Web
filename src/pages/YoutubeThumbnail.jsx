import { useState } from "react";

const SIZES = [
  { key: "maxresdefault", label: "Full HD", size: "1280 × 720", file: "maxresdefault.jpg" },
  { key: "sddefault", label: "SD", size: "640 × 480", file: "sddefault.jpg" },
  { key: "hqdefault", label: "High Quality", size: "480 × 360", file: "hqdefault.jpg" },
  { key: "mqdefault", label: "Medium", size: "320 × 180", file: "mqdefault.jpg" },
  { key: "default", label: "Default", size: "120 × 90", file: "default.jpg" },
];

function extractId(input) {
  const s = input.trim();
  if (!s) return null;
  // Plain 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  // watch?v=, youtu.be/, shorts/, live/, embed/, v/
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/|v\/)([a-zA-Z0-9_-]{11})/);
  if (m) return m[1];
  // ?vi= or /watch/...
  const m2 = s.match(/[?&]vi?=([a-zA-Z0-9_-]{11})/);
  if (m2) return m2[1];
  return null;
}

export default function YoutubeThumbnail() {
  const [input, setInput] = useState("");
  const [videoId, setVideoId] = useState("");
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState("");
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wanalab_thumb_history") || "[]"); } catch { return []; }
  });

  function thumbUrl(id, file) {
    return `https://i.ytimg.com/vi/${id}/${file}`;
  }

  async function onGet() {
    const id = extractId(input);
    if (!id) { setError("Invalid YouTube URL. Paste a watch, youtu.be, shorts or live link."); setVideoId(""); setInfo(null); return; }
    setError(""); setLoading(true); setVideoId(id);
    try {
      const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
      if (r.ok) {
        const d = await r.json();
        setInfo({ title: d.title, author: d.author_name, authorUrl: d.author_url });
      } else setInfo(null);
      const item = { id, title: "", at: Date.now() };
      const next = [item, ...history.filter((h) => h.id !== id)].slice(0, 10);
      setHistory(next);
      localStorage.setItem("wanalab_thumb_history", JSON.stringify(next));
    } catch { setInfo(null); }
    finally { setLoading(false); }
  }

  async function onDownload(size) {
    const url = thumbUrl(videoId, size.file);
    setDownloading(size.key);
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error("not found");
      const blob = await r.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `youtube-thumbnail-${videoId}-${size.key}.jpg`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      // CORS / Max HD missing — open full image instead
      window.open(url, "_blank");
    }
    finally { setDownloading(""); }
  }

  function copyText(t) {
    if (navigator.clipboard) navigator.clipboard.writeText(t);
  }

  function loadExample() {
    setInput("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>▶️ YouTube Thumbnail Downloader</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Download HD thumbnails in Full HD 1080p, SD, HQ, MQ. No watermark. Free. Works for Watch, Shorts & Live.</p>

      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") onGet(); }}
          placeholder="Paste YouTube link — youtube.com/watch?v=... / youtu.be/... / Shorts..."
          style={{ flex: 1, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0" }}
        />
        <button onClick={onGet} disabled={loading} style={{ padding: "14px 20px", borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>
          {loading ? "..." : "Get Thumbnail →"}
        </button>
      </div>
      <div style={{ marginTop: 8, fontSize: 12, color: "#666" }}>
        <button onClick={loadExample} style={{ background: "none", border: 0, color: "#6366f1", cursor: "pointer" }}>Try example →</button>
        {" "}• Paste any YouTube URL, we extract the ID automatically.
      </div>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {videoId && (
        <>
          {info && (
            <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{info.title}</div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>Channel: {info.author} • Video ID: {videoId}</div>
            </div>
          )}

          <div style={{ marginTop: 16, borderRadius: 16, overflow: "hidden", border: "1px solid #f1f5f9", background: "#000" }}>
            <img
              src={thumbUrl(videoId, "maxresdefault.jpg")}
              alt="YouTube thumbnail Full HD"
              style={{ width: "100%", display: "block" }}
              onError={(e) => { e.currentTarget.src = thumbUrl(videoId, "hqdefault.jpg"); }}
            />
          </div>
          <p style={{ fontSize: 12, color: "#666" }}>Preview above: Full HD if available, otherwise HQ. All sizes below are downloadable.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, marginTop: 12 }}>
            {SIZES.map((s) => (
              <div key={s.key} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, overflow: "hidden" }}>
                <img
                  src={thumbUrl(videoId, s.file)}
                  alt={`Thumbnail ${s.label}`}
                  style={{ width: "100%", height: 140, objectFit: "cover", display: "block", background: "#f1f5f9" }}
                  onError={(e) => { e.currentTarget.style.opacity = 0.3; }}
                />
                <div style={{ padding: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{s.label} — {s.size}</div>
                  <div style={{ fontSize: 11, color: "#666", wordBreak: "break-all", marginTop: 4 }}>{thumbUrl(videoId, s.file)}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <button onClick={() => onDownload(s)} style={{ flex: 1, padding: "8px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>
                      {downloading === s.key ? "Downloading..." : "⬇ Download"}
                    </button>
                    <button onClick={() => copyText(thumbUrl(videoId, s.file))} style={{ padding: "8px 12px", borderRadius: 10, fontSize: 12 }}>📋 Copy</button>
                    <a href={thumbUrl(videoId, s.file)} target="_blank" rel="noopener" style={{ padding: "8px 12px", borderRadius: 10, fontSize: 12, textDecoration: "none", color: "#000", border: "1px solid #e2e8f0" }}>↗ Open</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {history.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Recent</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {history.map((h) => (
              <button key={h.id} onClick={() => { setInput(`https://www.youtube.com/watch?v=${h.id}`); setVideoId(h.id); }} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12 }}>
                {h.id}
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
