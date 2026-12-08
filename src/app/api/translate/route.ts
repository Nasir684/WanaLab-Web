import { NextResponse } from "next/server";

// POST { text, from: "auto" | code, to: code }
// Uses MyMemory (free, no key) + LibreTranslate fallback. No hardcoded pairs.
export async function POST(req: Request) {
  try {
    const { text, from = "auto", to } = await req.json();
    const q = (text || "").toString().slice(0, 5000);
    if (!q.trim() || !to) {
      return NextResponse.json({ error: "Missing text or target language" }, { status: 400 });
    }
    const source = from === "auto" ? "autodetect" : from;

    // 1. MyMemory
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${source}|${to}`;
      const r = await fetch(url, { next: { revalidate: 0 } });
      const d = await r.json();
      const out = d?.responseData?.translatedText;
      if (out && out.toLowerCase() !== q.toLowerCase()) {
        return NextResponse.json({
          translatedText: out,
          detected: d?.responseData?.detectedLanguage || null,
          provider: "mymemory",
        });
      }
    } catch { /* fall through */ }

    // 2. LibreTranslate fallback
    try {
      const r = await fetch("https://libretranslate.com/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q, source: source === "autodetect" ? "auto" : source, target: to, format: "text" }),
      });
      const d = await r.json();
      if (d?.translatedText) {
        return NextResponse.json({ translatedText: d.translatedText, detected: null, provider: "libre" });
      }
    } catch { /* fall through */ }

    return NextResponse.json({ error: "Translation failed. Try again." }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
    }
