import { useState, useEffect } from "react";

const LANGS = [
  { key: "eng", label: "English" }, { key: "urd", label: "Urdu" },
  { key: "ara", label: "Arabic" }, { key: "hin", label: "Hindi" },
  { key: "pus", label: "Pashto" }, { key: "fra", label: "French" },
  { key: "deu", label: "German" }, { key: "spa", label: "Spanish" },
  { key: "tur", label: "Turkish" },
];

export default function OCR() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [lang, setLang] = useState("eng");
  const [text, setText] = useState("");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(!!window.Tesseract);

  useEffect(() => {
    if (window.Tesseract) { setReady(true); return; }
    let s = document.querySelector('script[data-tesseract]');
    if (!s) {
      s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.async = true; s.dataset.tesseract = "1";
      document.head.appendChild(s);
    }
    const onLoad = () => setReady(true);
    const onError = () => setError("OCR engine failed to load. Check internet and reload.");
    s.addEventListener("load", onLoad);
    s.addEventListener("error", onError);
    return () => { s.removeEventListener("load", onLoad); s.removeEventListener("error", onError); };
  }, []);

  function onFile(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please select an image file."); return; }
    setError(""); setFile(f); setText(""); setProgress(0); setStatus("");
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }

  async function extract() {
    if (!preview) { setError("Select an image first."); return; }
    if (!window.Tesseract) { setError("OCR engine still loading. Wait a few seconds and try again."); return; }
    setLoading(true); setError(""); setText(""); setProgress(0); setCopied(false);
    try {
      setStatus("Loading OCR engine...");
      const result = await window.Tesseract.recognize(preview, lang, {
        logger: (m) => {
          if (m.status === "recognizing text") setProgress(Math.round(m.progress * 100));
          setStatus(m.status);
        },
      });
      const out = result.data.text.trim();
      setText(out); setStatus("Done"); setProgress(100);
      if (!out) setError("No text found. Try a clearer image with larger text.");
    } catch { setError("OCR failed. Try another image or reload the page."); }
    finally { setLoading(false); }
  }

  function copyText() {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function downloadTxt() {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (file?.name?.replace(/\.[^.]+$/, "") || "ocr") + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>👁️ Image to Text OCR</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Extract text from photos, screenshots, documents. English, Urdu, Arabic, Hindi, Pashto + more. Copy or download as .txt. Browser-only, no upload.</p>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }} style={{ marginTop: 20, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 20, textAlign: "center", background: "#fff" }}>
        <div style={{ fontSize: 32 }}>📁</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>Drop image here or</div>
        <label style={{ display: "inline-block", marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Choose Image
          <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files[0])} style={{ display: "none" }} />
        </label>
        <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>Clear photo with large text works best • First run downloads OCR data{ready ? "" : " • Loading engine..."}</div>
      </div>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {preview && (
        <>
          <div style={{ marginTop: 16, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", fontSize: 13 }}>
              <label>Language:
                <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ marginLeft: 6, padding: 10, borderRadius: 8 }}>
                  {LANGS.map((l) => <option key={l.key} value={l.key}>{l.label}</option>)}
                </select>
              </label>
              <button onClick={extract} disabled={loading || !ready} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: loading || !ready ? "#94a3b8" : "#000", color: "#fff", fontWeight: 700, border: 0 }}>
                {loading ? `Extracting... ${progress}%` : ready ? "Extract Text →" : "Loading OCR Engine..."}
              </button>
            </div>
            {loading && (
              <div style={{ marginTop: 12 }}>
                <div style={{ height: 8, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" }}><div style={{ width: `${progress}%`, height: "100%", background: "#000", transition: "width 0.3s" }}></div></div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 6 }}>{status} • {progress}% — keep this tab open</div>
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12, marginTop: 12 }}>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Image</div>
              <img src={preview} alt="OCR source" style={{ width: "100%", borderRadius: 10, marginTop: 8, maxHeight: 320, objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Extracted Text {text ? `• ${words} words • ${text.length} chars` : ""}</div>
              {text ? (
                <>
                  <textarea value={text} onChange={(e) => setText(e.target.value)} dir="auto" style={{ width: "100%", minHeight: 180, marginTop: 8, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 14, lineHeight: 1.6, boxSizing: "border-box" }} />
                  <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                    <button onClick={copyText} style={{ flex: "1 1 130px", padding: 12, borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, border: 0 }}>{copied ? "✓ Copied!" : "📋 Copy Text"}</button>
                    <button onClick={downloadTxt} style={{ flex: "1 1 130px", padding: 12, borderRadius: 10, background: "#f59e0b", color: "#fff", fontWeight: 700, border: 0 }}>⬇ Download .txt</button>
                  </div>
                </>
              ) : <div style={{ padding: 40, textAlign: "center", color: "#999", fontSize: 13 }}>Press Extract Text to see result</div>}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
