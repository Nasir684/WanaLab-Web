import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Watermark() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [text, setText] = useState("© WanaLab.org");
  const [position, setPosition] = useState("bottom-right");
  const [opacity, setOpacity] = useState(0.6);
  const [fontSize, setFontSize] = useState(32);
  const [color, setColor] = useState("#ffffff");
  const [tile, setTile] = useState(false);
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

  function getPos(w, h, tw, th) {
    const pad = 20;
    switch (position) {
      case "top-left": return [pad, pad + th];
      case "top-right": return [w - tw - pad, pad + th];
      case "bottom-left": return [pad, h - pad];
      case "bottom-right": return [w - tw - pad, h - pad];
      case "center": return [(w - tw) / 2, (h + th) / 2];
      default: return [w - tw - pad, h - pad];
    }
  }

  async function applyWatermark() {
    if (!file) { setError("Select an image first."); return; }
    if (!text.trim()) { setError("Enter watermark text."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.drawImage(img, 0, 0);
      const size = Math.round((fontSize / 500) * canvas.width);
      ctx.font = `700 ${size}px Arial, sans-serif`;
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.textBaseline = "alphabetic";
      if (tile) {
        ctx.save();
        for (let y = size; y < canvas.height + size; y += size * 4) {
          for (let x = 0; x < canvas.width + size * 4; x += size * 8) {
            ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4); ctx.fillText(text, 0, 0); ctx.restore();
          }
        }
        ctx.restore();
      } else {
        const tw = ctx.measureText(text).width;
        const [x, y] = getPos(canvas.width, canvas.height, tw, size);
        ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 4; ctx.shadowOffsetX = 1; ctx.shadowOffsetY = 1;
        ctx.fillText(text, x, y);
      }
      ctx.globalAlpha = 1;
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-watermarked.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Watermark failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const POSITIONS = [
    { key: "top-left", label: "↖ Top Left" },
    { key: "top-right", label: "↗ Top Right" },
    { key: "center", label: "◎ Center" },
    { key: "bottom-left", label: "↙ Bottom Left" },
    { key: "bottom-right", label: "↘ Bottom Right" },
  ];

  const getPreviewPos = () => {
    switch (position) {
      case "top-left": return { top: 12, left: 12, right: "auto", bottom: "auto", transform: "none" };
      case "top-right": return { top: 12, right: 12, left: "auto", bottom: "auto", transform: "none" };
      case "center": return { top: "50%", left: "50%", right: "auto", bottom: "auto", transform: "translate(-50%,-50%)" };
      case "bottom-left": return { bottom: 12, left: 12, top: "auto", right: "auto", transform: "none" };
      default: return { bottom: 12, right: 12, top: "auto", left: "auto", transform: "none" };
    }
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>💧 Watermark</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Add text watermark to protect your photos. Position, opacity, tile repeat. Download as JPG / PNG / WEBP. Browser-only, no upload.</p>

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
            <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Watermark Text:
              <input value={text} onChange={(e) => { setText(e.target.value); setOutUrl(""); }} placeholder="© Your Name / Brand" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", marginTop: 6, fontWeight: 700 }} />
            </label>
            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 12 }}>Position:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              {POSITIONS.map((p) => (
                <button key={p.key} onClick={() => { setPosition(p.key); setTile(false); setOutUrl(""); }} style={{ padding: "10px 12px", borderRadius: 10, background: position === p.key && !tile ? "#000" : "#fff", color: position === p.key && !tile ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>{p.label}</button>
              ))}
              <button onClick={() => { setTile(!tile); setOutUrl(""); }} style={{ padding: "10px 12px", borderRadius: 10, background: tile ? "#000" : "#fff", color: tile ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>🔁 Tile Repeat {tile ? "✓ ON" : ""}</button>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12, fontSize: 13, alignItems: "center" }}>
              <label>Opacity: {Math.round(opacity * 100)}%<input type="range" min="0.1" max="1" step="0.05" value={opacity} onChange={(e) => { setOpacity(parseFloat(e.target.value)); setOutUrl(""); }} style={{ marginLeft: 6 }} /></label>
              <label>Size: {fontSize}<input type="range" min="16" max="80" value={fontSize} onChange={(e) => { setFontSize(parseInt(e.target.value)); setOutUrl(""); }} style={{ marginLeft: 6 }} /></label>
              <label>Color: <input type="color" value={color} onChange={(e) => { setColor(e.target.value); setOutUrl(""); }} /></label>
            </div>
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
            <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>Original: {origDim.w} × {origDim.h}px • {formatBytes(origSize)}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <button onClick={applyWatermark} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Applying..." : "Apply Watermark →"}</button>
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
              <div style={{ position: "relative", marginTop: 8 }}>
                <img src={outUrl || preview} alt="Watermarked" style={{ width: "100%", borderRadius: 10, maxHeight: 280, objectFit: "contain" }} />
                {!outUrl && <div style={{ position: "absolute", ...getPreviewPos(), fontWeight: 700, fontSize: Math.min(fontSize, 28), color, opacity, textShadow: "1px 1px 2px rgba(0,0,0,0.6)", pointerEvents: "none", whiteSpace: "nowrap" }}>{text}</div>}
              </div>
              {!outUrl && <div style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 6 }}>Live preview — press Apply to save</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
