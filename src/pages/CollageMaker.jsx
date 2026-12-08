import { useState } from "react";

export default function CollageMaker() {
  const [images, setImages] = useState([]);
  const [layout, setLayout] = useState("2");
  const [gap, setGap] = useState(8);
  const [bg, setBg] = useState("#ffffff");
  const [format, setFormat] = useState("jpeg");
  const [quality, setQuality] = useState(0.92);
  const [outUrl, setOutUrl] = useState("");
  const [outName, setOutName] = useState("collage.jpg");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onFiles(files) {
    const list = Array.from(files || []).filter((f) => f.type.startsWith("image/"));
    if (!list.length) { setError("Please select image files."); return; }
    setError(""); setOutUrl("");
    const readers = list.map((f) => new Promise((res) => {
      const r = new FileReader();
      r.onload = (e) => res({ name: f.name, src: e.target.result });
      r.readAsDataURL(f);
    }));
    Promise.all(readers).then((newImgs) => {
      const merged = [...images, ...newImgs].slice(0, 9);
      setImages(merged);
      if (merged.length >= 4) setLayout("4");
      else if (merged.length === 3) setLayout("3");
      else setLayout("2");
    });
  }

  function removeImage(idx) {
    setImages(images.filter((_, i) => i !== idx));
    setOutUrl("");
  }

  function move(idx, dir) {
    const arr = [...images];
    const to = idx + dir;
    if (to < 0 || to >= arr.length) return;
    [arr[idx], arr[to]] = [arr[to], arr[idx]];
    setImages(arr); setOutUrl("");
  }

  async function makeCollage() {
    if (images.length < 2) { setError("Add at least 2 images."); return; }
    setLoading(true); setError("");
    try {
      const loaded = await Promise.all(images.map((im) => new Promise((res, rej) => {
        const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = im.src;
      })));
      const cols = layout === "2" ? 2 : layout === "3" ? 3 : layout === "4" ? 2 : 3;
      const rows = Math.ceil(loaded.length / cols);
      const cell = 600;
      const canvas = document.createElement("canvas");
      canvas.width = cols * cell + gap * (cols + 1);
      canvas.height = rows * cell + gap * (rows + 1);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      loaded.forEach((img, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const x = gap + col * (cell + gap), y = gap + row * (cell + gap);
        const scale = Math.max(cell / img.naturalWidth, cell / img.naturalHeight);
        const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
        const sx = x + (cell - w) / 2, sy = y + (cell - h) / 2;
        ctx.save();
        ctx.beginPath(); ctx.rect(x, y, cell, cell); ctx.clip();
        ctx.drawImage(img, sx, sy, w, h);
        ctx.restore();
      });
      const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const blob = await new Promise((res) => canvas.toBlob(res, mime, format === "png" ? 1 : quality));
      setOutUrl(URL.createObjectURL(blob));
      setOutName(`collage-${images.length}-photos.${format === "jpeg" ? "jpg" : format}`);
    } catch { setError("Collage failed. Try other images."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const LAYOUTS = [
    { key: "2", label: "2 Columns" },
    { key: "3", label: "3 Columns" },
    { key: "4", label: "2×2 Grid (4)" },
    { key: "9", label: "3×3 Grid (9)" },
  ];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🖼️ Collage Maker</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Combine 2-9 photos into one collage. Grid layout, gap, background color. Download as JPG / PNG / WEBP. Browser-only, no upload.</p>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFiles(e.dataTransfer.files); }} style={{ marginTop: 20, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}>
        <div style={{ fontSize: 32 }}>📁</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>Drop images here or — {images.length}/9 added</div>
        <label style={{ display: "inline-block", marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          + Add Images (up to 9)
          <input type="file" accept="image/*" multiple onChange={(e) => onFiles(e.target.files)} style={{ display: "none" }} />
        </label>
        {images.length > 0 && <button onClick={() => { setImages([]); setOutUrl(""); }} style={{ marginLeft: 8, padding: "12px 16px", borderRadius: 10, background: "#fff", fontWeight: 700 }}>Clear All</button>}
      </div>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {images.length > 0 && (
        <>
          <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Layout:</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              {LAYOUTS.map((l) => (
                <button key={l.key} onClick={() => { setLayout(l.key); setOutUrl(""); }} style={{ padding: "10px 14px", borderRadius: 10, background: layout === l.key ? "#000" : "#fff", color: layout === l.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>{l.label}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12, fontSize: 13, alignItems: "center" }}>
              <label>Gap: {gap}px<input type="range" min="0" max="30" value={gap} onChange={(e) => { setGap(parseInt(e.target.value)); setOutUrl(""); }} style={{ marginLeft: 6 }} /></label>
              <label>Background: <input type="color" value={bg} onChange={(e) => { setBg(e.target.value); setOutUrl(""); }} /></label>
              <label>Format:
                <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: 6, padding: 8, borderRadius: 8 }}>
                  <option value="jpeg">JPG</option><option value="png">PNG</option><option value="webp">WEBP</option>
                </select>
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={makeCollage} disabled={loading || images.length < 2} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Making..." : "Make Collage →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download Collage</button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 12 }}>
            {images.map((im, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 12, padding: 8, position: "relative" }}>
                <img src={im.src} alt={im.name} style={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 8 }} />
                <div style={{ fontSize: 11, marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{i + 1}. {im.name}</div>
                <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                  <button onClick={() => move(i, -1)} style={{ flex: 1, padding: 6, borderRadius: 8, background: "#f1f5f9", fontWeight: 700 }}>←</button>
                  <button onClick={() => move(i, 1)} style={{ flex: 1, padding: 6, borderRadius: 8, background: "#f1f5f9", fontWeight: 700 }}>→</button>
                  <button onClick={() => removeImage(i)} style={{ flex: 1, padding: 6, borderRadius: 8, background: "#fee2e2", fontWeight: 700 }}>✕</button>
                </div>
              </div>
            ))}
          </div>

          {outUrl && (
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12, marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Result Collage</div>
              <img src={outUrl} alt="Collage" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 420, objectFit: "contain" }} />
            </div>
          )}
        </>
      )}
    </main>
  );
     }
