import { useMemo, useState } from "react";
import { LANGUAGES, langByCode } from "../lib/languages";

type HistoryItem = { from: string; to: string; src: string; out: string; at: number };

async function translateText(text: string, from: string, to: string): Promise<{ out: string; detected: string | null }> {
  const source = from === "auto" ? "autodetect" : from;
  // MyMemory — free, no key, works from browser
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${to}`);
  const d = await r.json();
  const out = d?.responseData?.translatedText;
  if (!out) throw new Error("Translation failed. Try again.");
  return { out, detected: d?.responseData?.detectedLanguage || null };
}

export default function UniversalTranslator() {
  const [text, setText] = useState("Hello, how are you? Welcome to WanaLab.");
  const [from, setFrom] = useState("auto");
  const [to, setTo] = useState("ur");
  const [out, setOut] = useState("");
  const [detected, setDetected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("wanalab_translate_history") || "[]"); } catch { return []; }
  });

  const toLang = useMemo(() => langByCode(to), [to]);
  const fromLang = useMemo(() => (from === "auto" ? null : langByCode(from)), [from]);

  async function onTranslate() {
    if (!text.trim()) return;
    setLoading(true); setError("");
    try {
      const res = await translateText(text.slice(0, 5000), from, to);
      setOut(res.out); setDetected(res.detected);
      const item = { from, to, src: text, out: res.out, at: Date.now() };
      const next = [item, ...history].slice(0, 10);
      setHistory(next);
      localStorage.setItem("wanalab_translate_history", JSON.stringify(next));
    } catch (e: any) { setError(e.message || "Failed"); }
    finally { setLoading(false); }
  }

  function swap() {
    if (from === "auto") return;
    setFrom(to); setTo(from); setText(out || text); setOut(text);
  }

  function speak(t: string, lang: string) {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(t); u.lang = lang;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🌍 Universal Translator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Translate between {LANGUAGES.length}+ languages. Auto-detect, voice, history, RTL support.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, marginTop: 20 }}>
        <label>FROM {detected ? `• Detected: ${langByCode(detected).name}` : ""}
          <select value={from} onChange={(e) => setFrom(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 12, marginTop: 4 }}>
            <option value="auto">✨ Auto-detect</option>
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name} — {l.native}</option>)}
          </select>
        </label>
        <button onClick={swap} style={{ alignSelf: "end", padding: "10px 14px", borderRadius: 12 }}>⇄</button>
        <label>TO
          <select value={to} onChange={(e) => setTo(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 12, marginTop: 4 }}>
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name} — {l.native}</option>)}
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} dir={fromLang?.rtl ? "rtl" : "ltr"} placeholder="Type or paste text..." style={{ width: "100%", padding: 14, borderRadius: 16 }} />
        <textarea value={out} readOnly rows={7} dir={toLang.rtl ? "rtl" : "ltr"} placeholder="Translation will appear here..." style={{ width: "100%", padding: 14, borderRadius: 16, background: "#f5f5f5" }} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#666" }}>
        <span>{text.length} / 5000</span>
        <span>
          <button onClick={() => speak(text, from === "auto" ? "en" : from)}>🔊 Speak</button>{" "}
          <button onClick={() => speak(out, to)} disabled={!out}>🔊 Speak Result</button>{" "}
          <button onClick={() => { navigator.clipboard?.writeText(out); }} disabled={!out}>📋 Copy</button>
        </span>
      </div>

      <button onClick={onTranslate} disabled={loading || !text.trim()} style={{ width: "100%", marginTop: 12, padding: 14, borderRadius: 999, background: "#000", color: "#fff", fontWeight: 700 }}>
        {loading ? "Translating..." : "Translate →"}
      </button>
      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      <h3 style={{ marginTop: 24 }}>Popular</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["ur", "ps", "ar", "hi", "es", "fr", "de", "zh-CN", "ja", "ko", "tr", "bn"].map((c) => (
          <button key={c} onClick={() => setTo(c)} style={{ padding: "6px 12px", borderRadius: 999, background: to === c ? "#000" : "#fff", color: to === c ? "#fff" : "#000" }}>{langByCode(c).name}</button>
        ))}
      </div>

      {history.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Recent</h3>
          {history.map((h, i) => (
            <button key={i} onClick={() => { setFrom(h.from); setTo(h.to); setText(h.src); setOut(h.out); }} style={{ display: "block", width: "100%", textAlign: "left", padding: 12, borderRadius: 12, marginBottom: 8 }}>
              <div style={{ fontSize: 12, color: "#666" }}>{h.from} → {langByCode(h.to).name}</div>
              <div style={{ fontSize: 14 }}>{h.src} → {h.out}</div>
            </button>
          ))}
        </>
      )}
    </main>
  );
}
