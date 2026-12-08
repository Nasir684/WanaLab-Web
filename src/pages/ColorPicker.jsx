import { useState } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#6366f1");
  const [copied, setCopied] = useState("");

  const PALETTES = [
    { name: "WanaLab Brand", colors: ["#0f172a", "#6366f1", "#f59e0b", "#ef4444", "#10b981"] },
    { name: "Sunset", colors: ["#ff6b6b", "#feca57", "#ff9ff3", "#ff6348", "#e17055"] },
    { name: "Ocean", colors: ["#0ea5e9", "#06b6d4", "#3b82f6", "#1e40af", "#0f766e"] },
    { name: "Forest", colors: ["#14532d", "#16a34a", "#84cc16", "#a3e635", "#166534"] },
    { name: "Pastel", colors: ["#fda4af", "#fcd34d", "#a7f3d0", "#bfdbfe", "#ddd6fe"] },
    { name: "Dark UI", colors: ["#09090b", "#18181b", "#27272a", "#3f3f46", "#52525b"] },
    { name: "Pakistan Green", colors: ["#01411c", "#ffffff", "#006600", "#00a651", "#c8102e"] },
  ];

  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  }

  function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    const rr = r / 255, gg = g / 255, bb = b / 255;
    const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rr) h = ((gg - bb) / d + (gg < bb ? 6 : 0));
      else if (max === gg) h = (bb - rr) / d + 2;
      else h = (rr - gg) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function getContrast(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.5 ? "#000000" : "#ffffff";
  }

  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);
  const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  const tailwind = `bg-[${color}]`;

  function copyValue(label, value) {
    navigator.clipboard.writeText(value).then(() => { setCopied(label); setTimeout(() => setCopied(""), 2000); });
  }

  function randomColor() {
    const r = Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    const g = Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    const b = Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    setColor(`#${r}${g}${b}`);
  }

  function lighten(hex, amt) {
    const { r, g, b } = hexToRgb(hex);
    const f = (v) => Math.min(255, Math.round(v + (255 - v) * amt)).toString(16).padStart(2, "0");
    return `#${f(r)}${f(g)}${f(b)}`;
  }

  function darken(hex, amt) {
    const { r, g, b } = hexToRgb(hex);
    const f = (v) => Math.max(0, Math.round(v * (1 - amt))).toString(16).padStart(2, "0");
    return `#${f(r)}${f(g)}${f(b)}`;
  }

  const shades = [0.8, 0.6, 0.4, 0.2, 0, -0.2, -0.4, -0.6].map((a) => (a >= 0 ? lighten(color, a) : darken(color, -a)));

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🎨 Color Picker</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Pick any color, get HEX, RGB, HSL. Copy for CSS, Tailwind, Canva, design. Free, browser-only.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
        <div style={{ background: color, borderRadius: 16, padding: 20, minHeight: 180, display: "flex", flexDirection: "column", justifyContent: "flex-end", transition: "background 0.2s" }}>
          <div style={{ color: getContrast(color), fontSize: 24, fontWeight: 800 }}>{color.toUpperCase()}</div>
          <div style={{ color: getContrast(color), fontSize: 12, opacity: 0.8 }}>Text on this color: {getContrast(color) === "#ffffff" ? "White" : "Black"}</div>
        </div>
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Pick Color:
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ width: "100%", height: 60, marginTop: 8, borderRadius: 10, border: "1px solid #e2e8f0", cursor: "pointer" }} />
          </label>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 10 }}>Or type HEX:
            <input value={color} onChange={(e) => { const v = e.target.value; if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) setColor(v); }} style={{ width: "100%", padding: 10, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0", fontFamily: "monospace" }} />
          </label>
          <button onClick={randomColor} style={{ width: "100%", marginTop: 10, padding: 10, borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>🎲 Random Color</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
        {[
          { label: "HEX", value: color },
          { label: "RGB", value: rgbStr },
          { label: "HSL", value: hslStr },
          { label: "Tailwind", value: tailwind },
        ].map((c) => (
          <div key={c.label} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div><div style={{ fontSize: 11, color: "#888" }}>{c.label}</div><div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{c.value}</div></div>
            <button onClick={() => copyValue(c.label, c.value)} style={{ padding: "8px 12px", borderRadius: 8, background: copied === c.label ? "#10b981" : "#000", color: "#fff", fontWeight: 700, fontSize: 12 }}>{copied === c.label ? "✓" : "Copy"}</button>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Shades of {color}</div>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          {shades.map((s) => (
            <div key={s} onClick={() => setColor(s)} title={s} style={{ flex: 1, height: 50, background: s, borderRadius: 10, cursor: "pointer", border: "1px solid #f1f5f9" }} />
          ))}
        </div>
        <div style={{ fontSize: 11, color: "#888", marginTop: 6 }}>Click any shade to use it</div>
      </div>

      <div style={{ marginTop: 12 }}>
        {PALETTES.map((p) => (
          <div key={p.name} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14, marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{p.name}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {p.colors.map((c) => (
                <div key={c} onClick={() => setColor(c)} title={c} style={{ flex: 1, height: 44, background: c, borderRadius: 10, cursor: "pointer", border: "1px solid #f1f5f9" }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
