import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressor() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [quality, setQuality] = useState(0.75);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [format, setFormat] = useState("jpeg");
  const [outUrl, setOutUrl] = useState("");
  const [outSize, setOutSize] = useState(0);
  const [outName, setOutName] = useState("");
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [newDim, setNewDim] = useState({ w: 0, h: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file (JPG, PNG, WEBP)."); return; }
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

  async function compress() {
    if (!file) { setError("Select an image first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image();
      img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      let w = img.naturalWidth, h = img.naturalHeight;
      if (w > maxWidth) { h = Math.round((h * maxWidth) / w); w = maxWidth; }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(img, 0, 0, w, h);
      setNewDim({ w, h });
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      if (!blob) throw new Error("Compression failed.");
      setOutSize(blob.size);
      setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-compressed.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Compression failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a");
    a.href = outUrl; a.download = outName; a.click();
  }

  const saved = origSize && outSize ? Math.max(0, Math.round((1 - outSize / origSize) * 100)) : 0;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🗜️ Image Compressor</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Compress JPG, PNG, WEBP in your browser. No upload, 100% private. Reduce size without losing quality.</p>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}
        style={{ marginTop: 20, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}
      >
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
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} />
              <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>{formatBytes(origSize)} • {origDim.w} × {origDim.h}px</div>
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Compressed {outUrl ? `— Saved ${saved}%` : ""}</div>
              {outUrl ? <img src={outUrl} alt="Compressed" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 260, objectFit: "contain" }} /> : <div style={{ padding: 40, textAlign: "center", color: "#999", fontSize: 13 }}>Press Compress to see result</div>}
              {outUrl && <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>{formatBytes(outSize)} • {newDim.w} × {newDim.h}px • Saved {saved}%</div>}
            </div>
          </div>

          <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
              <span>Quality: {Math.round(quality * 100)}%</span>
              <span>{quality < 0.5 ? "Smallest size" : quality < 0.8 ? "Balanced" : "Best quality"}</span>
            </div>
            <input type="range" min="0.1" max="0.95" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} style={{ width: "100%", marginTop: 8 }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <label style={{ fontSize: 13 }}>Max width:
                <select value={maxWidth} onChange={(e) => setMaxWidth(parseInt(e.target.value))} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value={800}>800px</option>
                  <option value={1200}>1200px</option>
                  <option value={1600}>1600px</option>
                  <option value={99999}>Original size</option>
                </select>
              </label>
              <label style={{ fontSize: 13 }}>Output:
                <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value="jpeg">JPG — smallest</option>
                  <option value="webp">WEBP — modern</option>
                  <option value="png">PNG — no loss</option>
                </select>
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={compress} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Compressing..." : "Compress Image →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download</button>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            {[0.9, 0.75, 0.5, 0.3].map((q) => (
              <button key={q} onClick={() => setQuality(q)} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12, background: quality === q ? "#000" : "#fff", color: quality === q ? "#fff" : "#000" }}>{Math.round(q * 100)}% quality</button>
            ))}
          </div>
        </>
      )}
    </main>
  );
      }
