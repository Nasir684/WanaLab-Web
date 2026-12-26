import { useState, useEffect } from "react";

export default function PDFMerger() {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(!!window.PDFLib);
  const [outUrl, setOutUrl] = useState("");

  useEffect(() => {
    if (window.PDFLib) { setReady(true); return; }
    let s = document.querySelector("script[data-pdflib]");
    if (!s) {
      s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
      s.async = true; s.dataset.pdflib = "1";
      document.head.appendChild(s);
    }
    const ok = () => setReady(true);
    const bad = () => setError("PDF engine failed to load. Check internet and reload.");
    s.addEventListener("load", ok); s.addEventListener("error", bad);
    return () => { s.removeEventListener("load", ok); s.removeEventListener("error", bad); };
  }, []);

  function onFiles(list) {
    const pdfs = [...list].filter((f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
    if (!pdfs.length) { setError("Please select PDF files only."); return; }
    setError(""); setOutUrl("");
    setFiles((old) => [...old, ...pdfs]);
  }

  function move(i, dir) {
    setFiles((old) => {
      const a = [...old]; const j = i + dir;
      if (j < 0 || j >= a.length) return old;
      [a[i], a[j]] = [a[j], a[i]];
      return a;
    });
    setOutUrl("");
  }

  async function merge() {
    if (files.length < 2) { setError("Select at least 2 PDF files to merge."); return; }
    if (!window.PDFLib) { setError("PDF engine still loading. Wait a few seconds."); return; }
    setLoading(true); setError(""); setOutUrl("");
    try {
      const { PDFDocument } = window.PDFLib;
      const out = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      setOutUrl(URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })));
    } catch {
      setError("Merge failed. One PDF may be password protected or damaged.");
    } finally { setLoading(false); }
  }

  const totalMB = (files.reduce((s, f) => s + f.size, 0) / 1024 / 1024).toFixed(2);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📄 PDF Merger</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Merge multiple PDFs into one file. Reorder with arrows. Browser-only, files never uploaded.</p>

      <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFiles(e.dataTransfer.files); }}
        style={{ marginTop: 20, border: "2px dashed #e2e8f0", borderRadius: 16, padding: 24, textAlign: "center", background: "#fff" }}>
        <div style={{ fontSize: 36 }}>📄</div>
        <div style={{ fontWeight: 700, marginTop: 8 }}>Drop PDFs here or</div>
        <label style={{ display: "inline-block", marginTop: 10, padding: "12px 20px", borderRadius: 10, background: "#000", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Choose PDFs
          <input type="file" accept="application/pdf,.pdf" multiple onChange={(e) => onFiles(e.target.files)} style={{ display: "none" }} />
        </label>
        <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>{ready ? "Select 2 or more PDFs" : "Loading PDF engine..."}</div>
      </div>

      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {files.length > 0 && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>{files.length} PDF{files.length > 1 ? "s" : ""} • {totalMB} MB total</div>
          {files.map((f, i) => (
            <div key={f.name + i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderBottom: "1px solid #f8fafc", fontSize: 13 }}>
              <span style={{ fontWeight: 800 }}>{i + 1}.</span>
              <span style={{ flex: 1, wordBreak: "break-all" }}>{f.name} <span style={{ color: "#94a3b8" }}>({(f.size / 1024).toFixed(0)} KB)</span></span>
              <button onClick={() => move(i, -1)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff" }}>↑</button>
              <button onClick={() => move(i, 1)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff" }}>↓</button>
              <button onClick={() => { setFiles(files.filter((_, x) => x !== i)); setOutUrl(""); }} style={{ padding: "6px 10px", borderRadius: 8, border: 0, background: "#fee2e2", color: "#dc2626", fontWeight: 700 }}>✕</button>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
            <button onClick={merge} disabled={loading || !ready} style={{ flex: "1 1 180px", padding: 14, borderRadius: 12, background: loading || !ready ? "#94a3b8" : "#dc2626", color: "#fff", fontWeight: 700, border: 0 }}>
              {loading ? "Merging..." : "Merge PDFs →"}
            </button>
            <button onClick={() => { setFiles([]); setOutUrl(""); }} style={{ padding: 14, borderRadius: 12, background: "#f1f5f9", fontWeight: 700, border: 0 }}>Clear</button>
          </div>
          {outUrl && (
            <a href={outUrl} download="wanalab-merged.pdf" style={{ display: "block", marginTop: 12, padding: 14, borderRadius: 12, background: "#10b981", color: "#fff", fontWeight: 700, textAlign: "center", textDecoration: "none" }}>
              ⬇ Download Merged PDF
            </a>
          )}
        </div>
      )}
    </main>
  );
}
