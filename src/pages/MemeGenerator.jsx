import { useState } from "react";

export default function MemeGenerator() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [topText, setTopText] = useState("WHEN YOU FINALLY");
  const [bottomText, setBottomText] = useState("FIX THE BUG");
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState("#ffffff");
  const [strokeColor, setStrokeColor] = useState("#000000");
  const [outUrl, setOutUrl] = useState("");
  const [outName, setOutName] = useState("meme.jpg");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file."); return; }
    setError(""); setFile(f); setOutUrl("");
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }

  const TEMPLATES = [
    { name: "Drake", img: "https://i.imgflip.com/30b1gx.jpg" },
    { name: "Distracted BF", img: "https://i.imgflip.com/1ur9b0.jpg" },
    { name: "Two Buttons", img: "https://i.imgflip.com/1g8my4.jpg" },
    { name: "Bernie", img: "https://i.imgflip.com/1c1uej.jpg" },
    { name: "This Is Fine", img: "https://i.imgflip.com/1c1uej.jpg" },
    { name: "Change My Mind", img: "https://i.imgflip.com/24y43o.jpg" },
  ];

  async function loadTemplate(url) {
    setError(""); setLoading(true);
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      setFile(new File([blob], "template.jpg", { type: "image/jpeg" }));
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(blob);
    } catch { setError("Template failed to load. Upload your own image instead."); }
    setLoading(false);
  }

  async function generate() {
    if (!preview) { setError("Select an image or template first."); return; }
    setLoading(true); setError("");
    try {
      const img = new Image(); img.crossOrigin = "anonymous"; img.src = preview;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const drawText = (text, y, isTop) => {
        if (!text.trim()) return;
        const size = Math.round((fontSize / 500) * canvas.width);
        ctx.font = `900 ${size}px Impact, Arial Black, sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = isTop ? "top" : "bottom";
        ctx.lineWidth = Math.max(4, size / 10); ctx.strokeStyle = strokeColor; ctx.fillStyle = textColor;
        ctx.lineJoin = "round";
        const words = text.toUpperCase().split(" ");
        const lines = []; let line = "";
        for (const w of words) {
          const test = line ? line + " " + w : w;
          if (ctx.measureText(test).width > canvas.width * 0.92 && line) { lines.push(line); line = w; } else line = test;
        }
        if (line) lines.push(line);
        const lineHeight = size * 1.15;
        const startY = isTop ? y : y - (lines.length - 1) * lineHeight;
        lines.forEach((l, i) => {
          const yy = startY + i * lineHeight;
          ctx.strokeText(l, canvas.width / 2, yy);
          ctx.fillText(l, canvas.width / 2, yy);
        });
      };
      drawText(topText, 12, true);
      drawText(bottomText, canvas.height - 12, false);
      const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.92));
      setOutUrl(URL.createObjectURL(blob));
      setOutName(file ? file.name.replace(/\.[^.]+$/, "") + "-meme.jpg" : "meme.jpg");
    } catch { setError("Generate failed. Try another image."); }
    finally { setLoading(false); }
  }

  function download() {
    if (!outUrl) return;
    const a = document.createElement("a"); a.href = outUrl; a.download = outName; a.click();
  }

  const memeStyle = { position: "relative", display: "inline-block", width: "100%" };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>😂 Meme Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Upload image or pick template, add top & bottom text, download meme. Browser-only, no upload.</p>

      <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Quick Templates:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {TEMPLATES.slice(0, 4).map((t) => (
            <button key={t.name} onClick={() => loadTemplate(t.img)} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12, border: 0 }}>{t.name}</button>
          ))}
        </div>
      </div>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }} style={{ marginTop: 12, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}>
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
            <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Top Text:
              <input value={topText} onChange={(e) => { setTopText(e.target.value); setOutUrl(""); }} placeholder="TOP TEXT" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", marginTop: 6, textTransform: "uppercase", fontWeight: 700 }} />
            </label>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 12 }}>Bottom Text:
              <input value={bottomText} onChange={(e) => { setBottomText(e.target.value); setOutUrl(""); }} placeholder="BOTTOM TEXT" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", marginTop: 6, textTransform: "uppercase", fontWeight: 700 }} />
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, fontSize: 13, alignItems: "center" }}>
              <label>Font Size: {fontSize}
                <input type="range" min="24" max="90" value={fontSize} onChange={(e) => { setFontSize(parseInt(e.target.value)); setOutUrl(""); }} style={{ marginLeft: 6 }} />
              </label>
              <label>Text: <input type="color" value={textColor} onChange={(e) => { setTextColor(e.target.value); setOutUrl(""); }} /></label>
              <label>Outline: <input type="color" value={strokeColor} onChange={(e) => { setStrokeColor(e.target.value); setOutUrl(""); }} /></label>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <button onClick={generate} disabled={loading} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "Generating..." : "Generate Meme →"}</button>
              <button onClick={download} disabled={!outUrl} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>⬇ Download Meme</button>
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12, marginTop: 12, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 700, textAlign: "left" }}>Live Preview {outUrl ? "• Saved" : ""}</div>
            <div style={memeStyle}>
              <img src={outUrl || preview} alt="Meme" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 420, objectFit: "contain" }} />
              {!outUrl && (
                <>
                  <div style={{ position: "absolute", top: 16, left: 0, right: 0, textAlign: "center", fontFamily: "Impact, Arial Black, sans-serif", fontWeight: 900, fontSize: Math.min(fontSize, 56), color: textColor, WebkitTextStroke: `2px ${strokeColor}`, textShadow: `2px 2px 0 ${strokeColor}`, wordBreak: "break-word", padding: "0 12px" }}>{topText.toUpperCase()}</div>
                  <div style={{ position: "absolute", bottom: 16, left: 0, right: 0, textAlign: "center", fontFamily: "Impact, Arial Black, sans-serif", fontWeight: 900, fontSize: Math.min(fontSize, 56), color: textColor, WebkitTextStroke: `2px ${strokeColor}`, textShadow: `2px 2px 0 ${strokeColor}`, wordBreak: "break-word", padding: "0 12px" }}>{bottomText.toUpperCase()}</div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
