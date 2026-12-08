import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

const FORMATS = [
  { key: "jpeg", label: "JPG", mime: "image/jpeg", ext: "jpg", desc: "Smallest, best for photos" },
  { key: "png", label: "PNG", mime: "image/png", ext: "png", desc: "Lossless, keeps transparency" },
  { key: "webp", label: "WEBP", mime: "image/webp", ext: "webp", desc: "Modern, small + quality" },
];

export default function ImageConverter() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [target, setTarget] = useState("webp");
  const [quality, setQuality] = useState(0.9);
  const [outUrl, setOutUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [outName, setOutName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file (JPG, PNG, WEBP, GIF)."); return; }
    setError(""); setFile(f); setOrigSize(f.size); setOutUrl(""); setOutSize(0);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      const img = new Image();
      img.onload = () => setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  }

  async function convert() {
    if (!file) { setError("Select an image first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (target === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.drawImage(img, 0, 0);
      const fmt = FORMATS.find((x) => x.key === target);
      const blob = await new Promise((res) => canvas.toBlob(res, fmt.mime, target === "png" ? 1 : quality));
      if (!blob) throw new Error("Convert failed");
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}.${fmt.ext}`);
    } catch { setError("Convert failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const saved = origSize && outSize ? Math.round((1 - outSize / origSize) * 100) : 0;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔄 Image Converter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Convert PNG ↔ JPG ↔ WEBP in your browser. No upload, 100% private. Keep quality, reduce size.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        {FORMATS.map((f) => (
          <button key={f.key} onClick={() => setTarget(f.key)} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: target === f.key ? "#000" : "#fff", color: target === f.key ? "#fff" : "#000", border: "1px solid #e2e8f0" }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{f.label}</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>{f.desc}</div>
          </button>
        ))}
      </div>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }} style={{ marginTop: 16, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}>
        <div style={{ fontSize: 32 }}>📁</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>Drop image here or</div>
        <label style={{ display: "inline-block", marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Choose Image
          <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files[0])} style={{ display: "none" }} />
        </label>
        <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>JPG • PNG • WEBP • GIF — processed locally, never uploaded</div>
      </div>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {preview && (
        <>
          <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
            <div style={{ fontSize: 13 }}>Original: <b>{file.name}</b> • {formatBytes(origSize)} • {origDim.w} × {origDim.h}px</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Convert to: <b>{FORMATS.find((x) => x.key === target).label}</b>{target !== "png" && <> • Quality: {Math.round(quality * 100)}%</>}</div>
            {target !== "png" && <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} style={{ width: "100%", marginTop: 8 }} />}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <button onClick={convert} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Converting..." : `Convert to ${FORMATS.find((x) => x.key === target).label} →`}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download {outName || ""}</button>
            </div>
            {outUrl && <div style={{ fontSize: 13, color: saved >= 0 ? "green" : "red", marginTop: 10, fontWeight: 700 }}>Result: {formatBytes(outSize)} • {saved >= 0 ? `Saved ${saved}%` : `Larger by ${Math.abs(saved)}%`}</div>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Converted {outUrl ? `• ${FORMATS.find((x) => x.key === target).label}` : ""}</div>
              {outUrl ? <img src={outUrl} alt="Converted" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} /> : <div style={{ padding: 40, textAlign: "center", color: "#999", fontSize: 13 }}>Press Convert to see result</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
  }
