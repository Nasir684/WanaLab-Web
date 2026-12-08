import { useState, useEffect } from "react";

export default function TextToSpeech() {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState([]);
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function loadVoices() {
      const v = window.speechSynthesis?.getVoices() || [];
      setVoices(v);
    }
    loadVoices();
    window.speechSynthesis?.addEventListener("voiceschanged", loadVoices);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", loadVoices);
  }, []);

  function speak() {
    if (!text.trim()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voices[voiceIdx]) u.voice = voices[voiceIdx];
    u.rate = rate; u.pitch = pitch;
    u.onstart = () => { setSpeaking(true); setPaused(false); };
    u.onend = () => { setSpeaking(false); setPaused(false); };
    u.onerror = () => { setSpeaking(false); };
    window.speechSynthesis.speak(u);
  }

  function pauseResume() {
    if (paused) { window.speechSynthesis.resume(); setPaused(false); }
    else { window.speechSynthesis.pause(); setPaused(true); }
  }

  function stop() {
    window.speechSynthesis.cancel();
    setSpeaking(false); setPaused(false);
  }

  function copyText() {
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const sample = "Hello! Welcome to WanaLab from Wana, South Waziristan. This is a free Text to Speech tool. Type any text and press Speak to hear it.";

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const estSec = Math.round((words / 150) * 60);

  const filteredVoices = voices.map((v, i) => ({ v, i })).filter(({ v }) => /en|ur|ar|hi|fr|de|es|tr/i.test(v.lang));

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🗣️ Text to Speech</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Type text, hear it in English, Urdu, Arabic + more. Speed + pitch control. Works in your browser, no upload, 100% private.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
        <button onClick={() => setText(sample)} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700 }}>Try Sample Text</button>
        <button onClick={() => { setText(""); stop(); }} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>Clear</button>
        <span style={{ marginLeft: "auto", fontSize: 13, color: "#888" }}>{words} words • ~{estSec} sec</span>
      </div>

      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text to hear it..." style={{ width: "100%", minHeight: 180, marginTop: 12, padding: 16, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 15, lineHeight: 1.7 }} />

      <div style={{ marginTop: 12, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Voice:
          <select value={voiceIdx} onChange={(e) => setVoiceIdx(parseInt(e.target.value))} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #e2e8f0", marginTop: 6 }}>
            {voices.length === 0 && <option value={0}>Loading voices... (try on Chrome / Android)</option>}
            {(filteredVoices.length ? filteredVoices : voices.map((v, i) => ({ v, i }))).map(({ v, i }) => (
              <option key={i} value={i}>{v.name} — {v.lang} {v.default ? "(Default)" : ""}</option>
            ))}
          </select>
        </label>
        <label style={{ display: "block", fontSize: 13, marginTop: 12 }}>Speed: {rate}x
          <input type="range" min="0.5" max="2" step="0.1" value={rate} onChange={(e) => setRate(parseFloat(e.target.value))} style={{ width: "100%" }} />
        </label>
        <label style={{ display: "block", fontSize: 13, marginTop: 6 }}>Pitch: {pitch}
          <input type="range" min="0.5" max="2" step="0.1" value={pitch} onChange={(e) => setPitch(parseFloat(e.target.value))} style={{ width: "100%" }} />
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          {!speaking ? (
            <button onClick={speak} disabled={!text.trim()} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>▶️ Speak →</button>
          ) : (
            <>
              <button onClick={pauseResume} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>{paused ? "▶️ Resume" : "⏸ Pause"}</button>
              <button onClick={stop} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#ef4444", color: "#fff", fontWeight: 700 }}>⏹ Stop</button>
            </>
          )}
          <button onClick={copyText} style={{ flex: "1 1 100px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>{copied ? "✓ Copied" : "📋 Copy Text"}</button>
        </div>
        {speaking && <div style={{ fontSize: 12, color: "#10b981", marginTop: 8, fontWeight: 700 }}>● Speaking... {paused ? "(Paused)" : ""}</div>}
        <div style={{ fontSize: 12, color: "#888", marginTop: 8 }}>Tip: On iPhone, use Safari. On Android, use Chrome for best voices. Urdu voice appears if installed on your device.</div>
      </div>
    </main>
  );
}
