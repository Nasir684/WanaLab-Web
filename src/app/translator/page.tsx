"use client";
import { useEffect, useMemo, useState } from "react";
import { LANGUAGES, langByCode } from "@/lib/languages";

type HistoryItem = { from: string; to: string; src: string; out: string; at: number };

export default function TranslatorPage() {
  const [text, setText] = useState("Hello, how are you? Welcome to WanaLab.");
  const [from, setFrom] = useState("auto");
  const [to, setTo] = useState("ur");
  const [out, setOut] = useState("");
  const [detected, setDetected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try { setHistory(JSON.parse(localStorage.getItem("wanalab_translate_history") || "[]")); } catch {}
  }, []);

  const toLang = useMemo(() => langByCode(to), [to]);
  const fromLang = useMemo(() => (from === "auto" ? null : langByCode(from)), [from]);

  async function translate() {
    if (!text.trim()) return;
    setLoading(true); setError("");
    try {
      const r = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, from, to }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Failed");
      setOut(d.translatedText);
      setDetected(d.detected || null);
      const item = { from, to, src: text, out: d.translatedText, at: Date.now() };
      const next = [item, ...history].slice(0, 10);
      setHistory(next);
      localStorage.setItem("wanalab_translate_history", JSON.stringify(next));
    } catch (e: any) {
      setError(e.message || "Failed");
    } finally { setLoading(false); }
  }

  function swap() {
    if (from === "auto") return;
    setFrom(to); setTo(from); setText(out || text); setOut(text);
  }

  function speak(t: string, lang: string) {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function copy(t: string) { navigator.clipboard?.writeText(t); }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">🌍 Universal Translator</h1>
      <p className="mt-1 text-sm text-gray-500">Translate between {LANGUAGES.length}+ languages. Auto-detect, voice, history, RTL support.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1fr]">
        <label className="block">
          <span className="text-xs font-bold">FROM {detected ? `• Detected: ${langByCode(detected).name}` : ""}</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5">
            <option value="auto">✨ Auto-detect</option>
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name} — {l.native}</option>)}
          </select>
        </label>
        <button onClick={swap} title="Swap languages" className="self-end rounded-xl border px-4 py-2.5 font-bold">⇄</button>
        <label className="block">
          <span className="text-xs font-bold">TO</span>
          <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2.5">
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name} — {l.native}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7}
            dir={fromLang?.rtl ? "rtl" : "ltr"}
            placeholder="Type or paste text..."
            className="w-full rounded-2xl border p-4 text-base outline-none" />
          <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
            <span>{text.length} / 5000 characters</span>
            <div className="flex gap-2">
              <button onClick={() => speak(text, from === "auto" ? "en" : from)} className="rounded-full border px-3 py-1">🔊 Speak</button>
              <button onClick={() => setText("")} className="rounded-full border px-3 py-1">Clear</button>
            </div>
          </div>
        </div>
        <div>
          <textarea value={out} readOnly rows={7}
            dir={toLang.rtl ? "rtl" : "ltr"}
            placeholder="Translation will appear here..."
            className="w-full rounded-2xl border bg-gray-50 p-4 text-base outline-none" />
          <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
            <span>{out ? `${out.length} characters` : ""}</span>
            <div className="flex gap-2">
              <button onClick={() => speak(out, to)} disabled={!out} className="rounded-full border px-3 py-1">🔊 Speak</button>
              <button onClick={() => copy(out)} disabled={!out} className="rounded-full border px-3 py-1">📋 Copy</button>
            </div>
          </div>
        </div>
      </div>

      <button onClick={translate} disabled={loading || !text.trim()}
        className="mt-4 w-full rounded-full bg-black py-3 font-bold text-white disabled:opacity-50">
        {loading ? "Translating..." : "Translate →"}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <h2 className="mt-6 font-bold">Popular</h2>
      <div className="mt-2 flex flex-wrap gap-2">
        {["ur", "ps", "ar", "hi", "es", "fr", "de", "zh-CN", "ja", "ko", "tr", "bn"].map((c) => (
          <button key={c} onClick={() => setTo(c)} className={`rounded-full border px-3 py-1 text-xs ${to === c ? "bg-black text-white" : ""}`}>
            {langByCode(c).name}
          </button>
        ))}
      </div>

      {history.length > 0 && (
        <>
          <h2 className="mt-6 font-bold">Recent</h2>
          <div className="mt-2 space-y-2">
            {history.map((h, i) => (
              <button key={i} onClick={() => { setFrom(h.from); setTo(h.to); setText(h.src); setOut(h.out); }}
                className="block w-full rounded-xl border p-3 text-left">
                <div className="text-xs text-gray-500">{langByCode(h.from === "auto" ? "auto" : h.from).name} → {langByCode(h.to).name}</div>
                <div className="truncate text-sm">{h.src} → {h.out}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
      }
