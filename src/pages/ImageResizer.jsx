import { useState } from "react";

const PRESETS = [
  { label: "Custom", w: "", h: "" },
  { label: "YouTube Thumbnail 1280×720", w: 1280, h: 720 },
  { label: "YouTube Banner 2560×1440", w: 2560, h: 1440 },
  { label: "Instagram Post 1080×1080", w: 1080, h: 1080 },
  { label: "Instagram Story 1080×1920", w: 1080, h: 1920 },
  { label: "Facebook Post 1200×630", w: 1200, h: 630 },
  { label: "WhatsApp DP 500×500", w: 500, h: 500 },
  { label: "Passport 600×600", w: 600, h: 600 },
  { label: "Small 800×600", w: 800, h: 600 },
];

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageResizer() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lock, setLock] = useState(true);
  const [preset, setPreset] = useState("Custom");
  const [format, setFormat] = useState("jpeg");
  const [quality, setQuality] = useState(0.9);
  const [outUrl, setOutUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [outName, setOutName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file."); return; }
    setError(""); setFile(f); setOrigSize(f.size); setOutUrl(""); setOutSize(0);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      const img = new Image();
      img.onload = () => {
        setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
        setWidth(img.naturalWidth); setHeight(img.naturalHeight);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  }

  function onWidth(v) {
    const w = parseInt(v) || 0; setWidth(w);
    if (lock && origDim.w && origDim.h) setHeight(Math.round((w * origDim.h) / origDim.w));
  }
  function onHeight(v) {
    const h = parseInt(v) || 0; setHeight(h);
    if (lock && origDim.w && origDim.h) setWidth(Math.round((h * origDim.w) / origDim.h));
  }

  function onPreset(label) {
    setPreset(label);
    const p = PRESETS.find((x) => x.label === label);
    if (p && p.w) { setWidth(p.w); setHeight(p.h); }
  }

  function swap() { setWidth(height); setHeight(width); }

  async function resize() {
    if (!file) { setError("Select an image first."); return; }
    if (!width || !height || width > 8000 || height > 8000) { setError("Enter valid width and height (max 8000)."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, width, height); }
      ctx.drawImage(img, 0, 0, width, height);
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-${width}x${height}.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Resize failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📐 Image Resizer</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Resize to any custom WxH. Keep aspect ratio, presets for YouTube, Instagram, Facebook. Browser-only, no upload.</p>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }} style={{ marginTop: 20, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}>
        <div style={{ fontSize: 32 }}>📁</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>Drop image here or</div>
        <label style={{ display: "inline-block", marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Choose Image
          <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files[0])} style={{ display: "none" }} />
        </label>
      </div>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {preview && (
        <>
          <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Preset sizes:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {PRESETS.map((p) => (
                <button key={p.label} onClick={() => onPreset(p.label)} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12, background: preset === p.label ? "#000" : "#fff", color: preset === p.label ? "#fff" : "#000" }}>{p.label}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 700 }}>Width:
                <input type="number" value={width} onChange={(e) => onWidth(e.target.value)} style={{ width: 110, marginLeft: 6, padding: 10, borderRadius: 8, border: "1px solid #e2e8f0" }} /> px
              </label>
              <button onClick={swap} style={{ padding: "10px 14px", borderRadius: 8 }}>⇄ Swap</button>
              <label style={{ fontSize: 13, fontWeight: 700 }}>Height:
                <input type="number" value={height} onChange={(e) => onHeight(e.target.value)} style={{ width: 110, marginLeft: 6, padding: 10, borderRadius: 8, border: "1px solid #e2e8f0" }} /> px
              </label>
              <label style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} /> 🔒 Keep ratio
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, fontSize: 13 }}>
              <span>Original: {origDim.w} × {origDim.h}px • {formatBytes(origSize)}</span>
              <span>→ New: {width} × {height}px</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <label style={{ fontSize: 13 }}>Format:
                <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value="jpeg">JPG</option><option value="webp">WEBP</option><option value="png">PNG</option>
                </select>
              </label>
              <label style={{ fontSize: 13 }}>Quality: {Math.round(quality * 100)}%
                <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} style={{ marginLeft: 6 }} />
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={resize} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Resizing..." : "Resize Image →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download {width}×{height}</button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Resized {outUrl ? `• ${formatBytes(outSize)}` : ""}</div>
              {outUrl ? <img src={outUrl} alt="Resized" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} /> : <div style={{ padding: 40, textAlign: "center", color: "#999", fontSize: 13 }}>Press Resize to see result</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
      }
