import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

const FILTERS = [
  { key: "none", label: "Original", css: "none" },
  { key: "grayscale", label: "Grayscale", css: "grayscale(1)" },
  { key: "sepia", label: "Sepia", css: "sepia(1)" },
  { key: "invert", label: "Invert", css: "invert(1)" },
  { key: "vintage", label: "Vintage", css: "sepia(0.6) contrast(1.1) brightness(1.05)" },
  { key: "vivid", label: "Vivid", css: "saturate(1.8) contrast(1.2)" },
  { key: "cool", label: "Cool", css: "hue-rotate(180deg) saturate(1.2)" },
  { key: "warm", label: "Warm", css: "sepia(0.3) saturate(1.4)" },
  { key: "blur", label: "Blur", css: "blur(4px)" },
  { key: "bright", label: "Bright", css: "brightness(1.4)" },
  { key: "dark", label: "Dark / Moody", css: "brightness(0.7) contrast(1.2)" },
  { key: "bw", label: "B&W High Contrast", css: "grayscale(1) contrast(1.5)" },
];

export default function ImageFilters() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [selected, setSelected] = useState("none");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(100);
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
    setError(""); setFile(f); setOrigSize(f.size); setOutUrl(""); setOutSize(0); setSelected("none"); setBrightness(100); setContrast(100); setSaturate(100);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      const img = new Image();
      img.onload = () => setOrigDim({ w: img.naturalWidth, h: img.naturalHeight });
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  }

  function getCss() {
    const base = FILTERS.find((x) => x.key === selected)?.css || "none";
    if (base === "none") return `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%)`;
    if (selected === "blur") return base;
    return `${base} brightness(${brightness / 100}) contrast(${contrast / 100}) saturate(${saturate / 100})`;
  }

  async function applyFilter() {
    if (!file) { setError("Select an image first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.filter = getCss();
      ctx.drawImage(img, 0, 0);
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-${selected}-filter.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Filter failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🎨 Image Filters</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Grayscale, Sepia, Vintage, Vivid, Blur + custom Brightness / Contrast / Saturation. Live preview, download as JPG / PNG / WEBP. Browser-only, no upload.</p>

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
            <div style={{ fontSize: 13, fontWeight: 700 }}>Choose Filter:</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))", gap: 8, marginTop: 10 }}>
              {FILTERS.map((f) => (
                <button key={f.key} onClick={() => { setSelected(f.key); setOutUrl(""); }} style={{ padding: 8, borderRadius: 10, background: selected === f.key ? "#000" : "#fff", color: selected === f.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>
                  <img src={preview} alt={f.label} style={{ width: "100%", height: 50, objectFit: "cover", borderRadius: 6, filter: f.css }} />
                  <div style={{ marginTop: 4 }}>{f.label} {selected === f.key ? "✓" : ""}</div>
                </button>
              ))}
            </div>
            <div style={{ fontSize: 13, marginTop: 14, fontWeight: 700 }}>Adjust: {origDim.w} × {origDim.h}px • {formatBytes(origSize)}</div>
            <label style={{ display: "block", fontSize: 13, marginTop: 8 }}>Brightness: {brightness}%<input type="range" min="0" max="200" value={brightness} onChange={(e) => { setBrightness(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%" }} /></label>
            <label style={{ display: "block", fontSize: 13, marginTop: 6 }}>Contrast: {contrast}%<input type="range" min="0" max="200" value={contrast} onChange={(e) => { setContrast(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%" }} /></label>
            <label style={{ display: "block", fontSize: 13, marginTop: 6 }}>Saturation: {saturate}%<input type="range" min="0" max="200" value={saturate} onChange={(e) => { setSaturate(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%" }} /></label>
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
              <button onClick={applyFilter} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Applying..." : "Apply Filter →"}</button>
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
              <img src={outUrl || preview} alt="Filtered" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain", ...(outUrl ? {} : { filter: getCss() }) }} />
              {!outUrl && <div style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 6 }}>Live preview — press Apply to save</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
