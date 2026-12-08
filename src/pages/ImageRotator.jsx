import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageRotator() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [angle, setAngle] = useState(0);
  const [format, setFormat] = useState("jpeg");
  const [quality, setQuality] = useState(0.92);
  const [outUrl, setOutUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [outName, setOutName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file."); return; }
    setError(""); setFile(f); setOrigSize(f.size); setOutUrl(""); setOutSize(0); setAngle(0);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      const img = new Image();
      img.onload = () => setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  }

  function rotate(delta) {
    setAngle((a) => (a + delta + 360) % 360);
    setOutUrl("");
  }

  async function applyRotate() {
    if (!file) { setError("Select an image first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const rad = (angle * Math.PI) / 180;
      const cos = Math.abs(Math.cos(rad)), sin = Math.abs(Math.sin(rad));
      const w = Math.round(img.naturalWidth * cos + img.naturalHeight * sin);
      const h = Math.round(img.naturalWidth * sin + img.naturalHeight * cos);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); }
      ctx.translate(w / 2, h / 2); ctx.rotate(rad);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-rotated-${angle}deg.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Rotate failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔃 Image Rotator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Rotate 90°, 180°, 270° or any custom angle. Live preview, download as JPG / PNG / WEBP. Browser-only, no upload.</p>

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
            <div style={{ fontSize: 13, fontWeight: 700 }}>Rotate:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              <button onClick={() => rotate(-90)} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>↺ 90° Left</button>
              <button onClick={() => rotate(90)} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>↻ 90° Right</button>
              <button onClick={() => rotate(180)} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>↻ 180° Flip</button>
              <button onClick={() => { setAngle(0); setOutUrl(""); }} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, background: "#fff", fontWeight: 700 }}>⟲ Reset</button>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, marginTop: 16 }}>
              <span>Custom angle: {angle}°</span><span>Original: {origDim.w} × {origDim.h}px • {formatBytes(origSize)}</span>
            </div>
            <input type="range" min="0" max="360" step="1" value={angle} onChange={(e) => { setAngle(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%", marginTop: 8 }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, fontSize: 13 }}>
              <label>Format:
                <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value="jpeg">JPG</option><option value="png">PNG</option><option value="webp">WEBP</option>
                </select>
              </label>
              <label>Quality: {Math.round(quality * 100)}%
                <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} style={{ marginLeft: 6 }} />
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={applyRotate} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Rotating..." : `Apply ${angle}° →`}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download</button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original (0°)</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Preview — {angle}° {outUrl ? `• ${formatBytes(outSize)}` : ""}</div>
              <img src={outUrl || preview} alt="Rotated" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain", transform: outUrl ? "none" : `rotate(${angle}deg)` }} />
              {!outUrl && <div style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 6 }}>Live preview — press Apply to save</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
    }
