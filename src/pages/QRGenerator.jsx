import { useState } from "react";

export default function QRGenerator() {
  const [text, setText] = useState("https://wanalab.org");
  const [size, setSize] = useState(300);
  const [color, setColor] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [copied, setCopied] = useState(false);

  const qrUrl = text.trim()
    ? `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&color=${color.replace("#", "")}&bgcolor=${bg.replace("#", "")}&data=${encodeURIComponent(text.trim())}`
    : "";

  const presets = [
    { label: "🌐 Website", value: "https://wanalab.org" },
    { label: "📱 WhatsApp", value: "https://wa.me/923001234567" },
    { label: "📧 Email", value: "mailto:nasir@wanalab.org" },
    { label: "📞 Phone", value: "tel:+923001234567" },
    { label: "📍 Location", value: "https://maps.google.com/?q=Wana,South+Waziristan" },
  ];

  function copyText() {
    if (!qrUrl) return;
    navigator.clipboard.writeText(qrUrl).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  async function downloadQR() {
    if (!qrUrl) return;
    try {
      const res = await fetch(qrUrl);
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `wanalab-qr-${size}x${size}.png`;
      a.click();
    } catch {
      window.open(qrUrl, "_blank");
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>◫ QR Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Create QR code for link, WhatsApp, email, phone, text. Download as PNG. Free, no signup, browser-only.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        {presets.map((p) => (
          <button key={p.label} onClick={() => setText(p.value)} style={{ padding: "10px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>{p.label}</button>
        ))}
      </div>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 14 }}>Text / URL / WhatsApp / Email:
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste link or text... e.g. https://wanalab.org" style={{ width: "100%", minHeight: 90, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
      </label>

      <div style={{ marginTop: 12, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13, alignItems: "center" }}>
        <label>Size: {size}x{size}
          <input type="range" min="150" max="600" step="50" value={size} onChange={(e) => setSize(parseInt(e.target.value))} style={{ marginLeft: 6 }} />
        </label>
        <label>QR Color: <input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
        <label>Background: <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
      </div>

      {qrUrl ? (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Your QR Code — Scan to test:</div>
          <img src={qrUrl} alt="QR Code" style={{ width: Math.min(size, 300), height: Math.min(size, 300), marginTop: 12, borderRadius: 12, border: "1px solid #f1f5f9", background: bg }} />
          <div style={{ fontSize: 12, color: "#888", marginTop: 8, wordBreak: "break-all" }}>{text}</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14, justifyContent: "center" }}>
            <button onClick={downloadQR} style={{ flex: "1 1 160px", maxWidth: 260, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>⬇ Download PNG</button>
            <button onClick={copyText} style={{ flex: "1 1 120px", maxWidth: 200, padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy QR Link"}</button>
          </div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 40, marginTop: 12, textAlign: "center", color: "#999", fontSize: 13 }}>Enter text or link to generate QR</div>
      )}
    </main>
  );
                                                                                                                                     }
