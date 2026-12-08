import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageFlipper() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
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
    setError(""); setFile(f); setOrigSize(f.size); setOutUrl(""); setOutSize(0); setFlipH(false); setFlipV(false);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      const img = new Image();
      img.onload = () => setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  }

  function toggleH() { setFlipH((v) => !v); setOutUrl(""); }
  function toggleV() { setFlipV((v) => !v); setOutUrl(""); }

  async function applyFlip() {
    if (!file) { setError("Select an image first."); return; }
    if (!flipH && !flipV) { setError("Choose Horizontal or Vertical flip first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.translate(flipH ? canvas.width : 0, flipV ? canvas.height : 0);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      ctx.drawImage(img, 0, 0);
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      const mode = flipH && flipV ? "flipped-both" : flipH ? "flipped-horizontal" : "flipped-vertical";
      setOutName(`${base}-${mode}.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Flip failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const flipStyle = { transform: `scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})` };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>↔️ Image Flipper</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Flip horizontally or vertically. Fix mirror selfies, correct scanned images. Live preview, download as JPG / PNG / WEBP. Browser-only, no upload.</p>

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
            <div style={{ fontSize: 13, fontWeight: 700 }}>Flip:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              <button onClick={toggleH} style={{ flex: "1 1 120px", padding: 14, borderRadius: 10, background: flipH ? "#000" : "#fff", color: flipH ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>↔️ Horizontal {flipH ? "✓ ON" : ""}</button>
              <button onClick={toggleV} style={{ flex: "1 1 120px", padding: 14, borderRadius: 10, background: flipV ? "#000" : "#fff", color: flipV ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>↕️ Vertical {flipV ? "✓ ON" : ""}</button>
              <button onClick={() => { setFlipH(false); setFlipV(false); setOutUrl(""); }} style={{ flex: "1 1 120px", padding: 14, borderRadius: 10, background: "#fff", fontWeight: 700 }}>⟲ Reset</button>
            </div>
            <div style={{ fontSize: 13, color: "#666", marginTop: 10 }}>Original: {origDim.w} × {origDim.h}px • {formatBytes(origSize)} • Mode: {flipH && flipV ? "Both" : flipH ? "Horizontal" : flipV ? "Vertical" : "None"}</div>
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
              <button onClick={applyFlip} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Flipping..." : "Apply Flip →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download</button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Preview {outUrl ? `• ${formatBytes(outSize)}` : ""}</div>
              <img src={outUrl || preview} alt="Flipped" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain", ...(outUrl ? {} : flipStyle) }} />
              {!outUrl && <div style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 6 }}>Live preview — press Apply to save</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
                        }
