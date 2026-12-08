import { useState } from "react";

function formatBytes(b) {
  if (!b) return "0 KB";
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return { r: parseInt(h.substring(0, 2), 16), g: parseInt(h.substring(2, 4), 16), b: parseInt(h.substring(4, 6), 16) };
}

export default function BackgroundRemover() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [origSize, setOrigSize] = useState(0);
  const [origDim, setOrigDim] = useState({ w: 0, h: 0 });
  const [mode, setMode] = useState("white");
  const [customColor, setCustomColor] = useState("#ffffff");
  const [tolerance, setTolerance] = useState(60);
  const [feather, setFeather] = useState(1);
  const [bgPreview, setBgPreview] = useState("checker");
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

  function getTarget() {
    if (mode === "white") return { r: 255, g: 255, b: 255 };
    if (mode === "black") return { r: 0, g: 0, b: 0 };
    if (mode === "green") return { r: 0, g: 200, b: 0 };
    if (mode === "blue") return { r: 0, g: 100, b: 255 };
    return hexToRgb(customColor);
  }

  async function removeBg() {
    if (!file) { setError("Select an image first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const target = getTarget();
      const tol = tolerance;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const dist = Math.sqrt((r - target.r) ** 2 + (g - target.g) ** 2 + (b - target.b) ** 2);
        if (dist < tol) {
          data[i + 3] = 0;
        } else if (dist < tol + feather * 20) {
          data[i + 3] = Math.round(((dist - tol) / (feather * 20)) * 255);
        }
      }
      ctx.putImageData(imageData, 0, 0);
      const blob = await new Promise((res) => canvas.toBlob(res, "image/png", 1));
      setOutSize(blob.size); setOutUrl(URL.createObjectURL(blob));
      const base = file.name.replace(/\.[^.]+$/, "");
      setOutName(`${base}-no-bg.png`);
    } catch { setError("Remove failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const MODES = [
    { key: "white", label: "⬜ White BG", color: "#fff" },
    { key: "black", label: "⬛ Black BG", color: "#000" },
    { key: "green", label: "🟩 Green Screen", color: "#00c853" },
    { key: "blue", label: "🟦 Blue Screen", color: "#2196f3" },
    { key: "custom", label: "🎨 Custom Color", color: customColor },
  ];

  const checkerStyle = {
    backgroundImage: "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)",
    backgroundSize: "20px 20px", backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px", backgroundColor: "#fff",
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>✂️ Background Remover</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Remove White / Green Screen / Black / Any Color background. Transparent PNG output. Best for logos, product photos, green-screen. Browser-only, no upload.</p>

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
            <div style={{ fontSize: 13, fontWeight: 700 }}>Remove this background color:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              {MODES.map((m) => (
                <button key={m.key} onClick={() => { setMode(m.key); setOutUrl(""); }} style={{ flex: "1 1 110px", padding: 12, borderRadius: 10, background: mode === m.key ? "#000" : "#fff", color: mode === m.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>
                  <span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 4, background: m.color, border: "1px solid #ccc", verticalAlign: "middle", marginRight: 6 }}></span>{m.label} {mode === m.key ? "✓" : ""}
                </button>
              ))}
            </div>
            {mode === "custom" && (
              <label style={{ display: "block", fontSize: 13, marginTop: 12 }}>Pick color to remove: <input type="color" value={customColor} onChange={(e) => { setCustomColor(e.target.value); setOutUrl(""); }} style={{ marginLeft: 6 }} /> <span style={{ fontWeight: 700 }}>{customColor}</span> — Tip: Click the exact background color.</label>
            )}
            <label style={{ display: "block", fontSize: 13, marginTop: 12 }}>Tolerance: {tolerance} — higher = removes more shades
              <input type="range" min="10" max="200" value={tolerance} onChange={(e) => { setTolerance(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%" }} />
            </label>
            <label style={{ display: "block", fontSize: 13, marginTop: 6 }}>Feather / Smooth Edge: {feather}
              <input type="range" min="0" max="5" step="1" value={feather} onChange={(e) => { setFeather(parseInt(e.target.value)); setOutUrl(""); }} style={{ width: "100%" }} />
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10, fontSize: 13 }}>
              <label>Preview BG:
                <select value={bgPreview} onChange={(e) => setBgPreview(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value="checker">Checker (Transparent)</option><option value="white">White</option><option value="black">Black</option>
                </select>
              </label>
              <span style={{ color: "#888" }}>Original: {origDim.w} × {origDim.h}px • {formatBytes(origSize)}</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={removeBg} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Removing..." : "Remove Background →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download PNG</button>
            </div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 10 }}>Tip: For best result, use a photo with solid background. If edges look rough, lower Tolerance and increase Feather.</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Original</div>
              <img src={preview} alt="Original" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 280, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Transparent Result {outUrl ? `• ${formatBytes(outSize)}` : ""}</div>
              {outUrl ? <div style={{ borderRadius: 10, marginTop: 8, ...(bgPreview === "checker" ? checkerStyle : { background: bgPreview }) }}><img src={outUrl} alt="No BG" style={{ width: "100%", borderRadius: 10, maxHeight: 280, objectFit: "contain" }} /></div> : <div style={{ padding: 40, textAlign: "center", color: "#999", fontSize: 13 }}>Press Remove Background to see result</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
