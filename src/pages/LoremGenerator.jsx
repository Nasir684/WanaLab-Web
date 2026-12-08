import { useState } from "react";

const LOREM_WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum perspiciatis unde omnis iste natus error voluptatem accusantium doloremque laudantium totam rem aperiam eaque ab illo inventore veritatis quasi architecto beatae vitae dicta explicabo nemo enim ipsam voluptatem quia voluptas aspernatur odit aut fugit consequuntur magni dolores eos ratione sequi nesciunt neque porro quisquam numquam eius modi tempora incidunt magnam quaerat".split(" ");

function randomWord() {
  return LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
}
function makeSentence(min = 8, max = 16) {
  const len = min + Math.floor(Math.random() * (max - min + 1));
  let words = [];
  for (let i = 0; i < len; i++) words.push(randomWord());
  let s = words.join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1) + ".";
}
function makeParagraph(minSent = 4, maxSent = 7) {
  const n = minSent + Math.floor(Math.random() * (maxSent - minSent + 1));
  let out = [];
  for (let i = 0; i < n; i++) out.push(makeSentence());
  return out.join(" ");
}

export default function LoremGenerator() {
  const [type, setType] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  function generate() {
    let result = "";
    if (type === "paragraphs") {
      let paras = [];
      for (let i = 0; i < count; i++) paras.push(makeParagraph());
      result = paras.join("\n\n");
    } else if (type === "sentences") {
      let sents = [];
      for (let i = 0; i < count; i++) sents.push(makeSentence());
      result = sents.join(" ");
    } else {
      let words = [];
      for (let i = 0; i < count; i++) words.push(randomWord());
      result = words.join(" ");
      result = result.charAt(0).toUpperCase() + result.slice(1);
    }
    if (startWithLorem && type !== "words") {
      result = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. " + result;
    } else if (startWithLorem && type === "words") {
      result = "Lorem ipsum " + result.toLowerCase();
    }
    setOutput(result);
    setCopied(false);
  }

  function copyText() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function downloadTxt() {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "lorem-ipsum.txt"; a.click();
  }

  const wordsCount = output ? output.trim().split(/\s+/).length : 0;
  const charsCount = output.length;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>📝 Lorem Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate Lorem Ipsum placeholder text for designs, websites, mockups. Paragraphs, sentences or words. Copy or download. Browser-only, 100% private.</p>

      <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            { key: "paragraphs", label: "Paragraphs" },
            { key: "sentences", label: "Sentences" },
            { key: "words", label: "Words" },
          ].map((t) => (
            <button key={t.key} onClick={() => setType(t.key)} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, background: type === t.key ? "#000" : "#fff", color: type === t.key ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>{t.label}</button>
          ))}
        </div>
        <label style={{ display: "block", fontSize: 13, marginTop: 14 }}>How many {type}? <b>{count}</b>
          <input type="range" min="1" max={type === "words" ? 100 : type === "sentences" ? 20 : 10} value={count} onChange={(e) => setCount(parseInt(e.target.value))} style={{ width: "100%" }} />
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, marginTop: 8 }}>
          <input type="checkbox" checked={startWithLorem} onChange={(e) => setStartWithLorem(e.target.checked)} /> Start with classic "Lorem ipsum dolor sit amet..."
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          <button onClick={generate} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Generate Lorem →</button>
          <button onClick={copyText} disabled={!output} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy"}</button>
          <button onClick={downloadTxt} disabled={!output} style={{ flex: "1 1 120px", padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700 }}>⬇ Download .txt</button>
        </div>
      </div>

      {output ? (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 12, color: "#888" }}>{wordsCount} words • {charsCount} characters</div>
          <div style={{ marginTop: 10, fontSize: 15, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{output}</div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 40, marginTop: 12, textAlign: "center", color: "#999", fontSize: 13 }}>Press Generate Lorem to create placeholder text</div>
      )}
    </main>
  );
        }
