import { useState } from "react";

// Pure JS MD5 — no library needed, works offline
function md5(str) {
  function rl(n, c) { return (n << c) | (n >>> (32 - c)); }
  function add(x, y) { const l = (x & 0xffff) + (y & 0xffff); const m = (x >> 16) + (y >> 16) + (l >> 16); return (m << 16) | (l & 0xffff); }
  function cmn(q, a, b, x, s, t) { a = add(add(a, q), add(x, t)); return add(rl(a, s), b); }
  function ff(a, b, c, d, x, s, t) { return cmn((b & c) | (~b & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & ~d), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | ~d), a, b, x, s, t); }
  function md5blk(s) {
    const md = [];
    for (let i = 0; i < 64; i += 4) md[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
    return md;
  }
  function rhex(n) {
    let s = "";
    for (let j = 0; j < 4; j++) s += ("0" + ((n >> (j * 8 + 4)) & 0x0f).toString(16) + ("0" + ((n >> (j * 8)) & 0x0f).toString(16));
    return s;
  }
  function hex(x) { for (let i = 0; i < x.length; i++) x[i] = rhex(x[i]); return x.join(""); }
  function md5cycle(x, k) {
    let [a, b, c, d] = x;
    a = ff(a, b, c, d, k[0], 7, -680876936); d = ff(d, a, b, c, k[1], 12, -389564586); c = ff(c, d, a, b, k[2], 17, 606105819); b = ff(b, c, d, a, k[3], 22, -1044525330);
    a = ff(a, b, c, d, k[4], 7, -176418897); d = ff(d, a, b, c, k[5], 12, 1200080426); c = ff(c, d, a, b, k[6], 17, -1473231341); b = ff(b, c, d, a, k[7], 22, -45705983);
    a = ff(a, b, c, d, k[8], 7, 1770035416); d = ff(d, a, b, c, k[9], 12, -1958414417); c = ff(c, d, a, b, k[10], 17, -42063); b = ff(b, c, d, a, k[11], 22, -1990404162);
    a = ff(a, b, c, d, k[12], 7, 1804603682); d = ff(d, a, b, c, k[13], 12, -40341101); c = ff(c, d, a, b, k[14], 17, -1502002290); b = ff(b, c, d, a, k[15], 22, 1236535329);
    a = gg(a, b, c, d, k[1], 5, -165796510); d = gg(d, a, b, c, k[6], 9, -1069501632); c = gg(c, d, a, b, k[11], 14, 643717713); b = gg(b, c, d, a, k[0], 20, -373897302);
    a = gg(a, b, c, d, k[5], 5, -701558691); d = gg(d, a, b, c, k[10], 9, 38016083); c = gg(c, d, a, b, k[15], 14, -660478335); b = gg(b, c, d, a, k[4], 20, -405537848);
    a = gg(a, b, c, d, k[9], 5, 568446438); d = gg(d, a, b, c, k[14], 9, -1019803690); c = gg(c, d, a, b, k[3], 14, -187363961); b = gg(b, c, d, a, k[8], 20, 1163531501);
    a = gg(a, b, c, d, k[13], 5, -1444681467); d = gg(d, a, b, c, k[2], 9, -51403784); c = gg(c, d, a, b, k[7], 14, 1735328473); b = gg(b, c, d, a, k[12], 20, -1926607734);
    a = hh(a, b, c, d, k[5], 4, -378558); d = hh(d, a, b, c, k[8], 11, -2022574463); c = hh(c, d, a, b, k[11], 16, 1839030562); b = hh(b, c, d, a, k[14], 23, -35309556);
    a = hh(a, b, c, d, k[1], 4, -1530992060); d = hh(d, a, b, c, k[4], 11, 1272893353); c = hh(c, d, a, b, k[7], 16, -155497632); b = hh(b, c, d, a, k[10], 23, -1094730640);
    a = hh(a, b, c, d, k[13], 4, 681279174); d = hh(d, a, b, c, k[0], 11, -358537222); c = hh(c, d, a, b, k[3], 16, -722521979); b = hh(b, c, d, a, k[6], 23, 76029189);
    a = hh(a, b, c, d, k[9], 4, -640364487); d = hh(d, a, b, c, k[12], 11, -421815835); c = hh(c, d, a, b, k[15], 16, 530742520); b = hh(b, c, d, a, k[2], 23, -995338651);
    a = ii(a, b, c, d, k[0], 6, -198630844); d = ii(d, a, b, c, k[7], 10, 1126891415); c = ii(c, d, a, b, k[14], 15, -1416354905); b = ii(b, c, d, a, k[5], 21, -57434055);
    a = ii(a, b, c, d, k[12], 6, 1700485571); d = ii(d, a, b, c, k[3], 10, -1894986606); c = ii(c, d, a, b, k[10], 15, -1051523); b = ii(b, c, d, a, k[1], 21, -2054922799);
    a = ii(a, b, c, d, k[8], 6, 1873313359); d = ii(d, a, b, c, k[15], 10, -30611744); c = ii(c, d, a, b, k[6], 15, -1560198380); b = ii(b, c, d, a, k[13], 21, 1309151649);
    a = ii(a, b, c, d, k[4], 6, -145523070); d = ii(d, a, b, c, k[11], 10, -1120210379); c = ii(c, d, a, b, k[2], 15, 718787259); b = ii(b, c, d, a, k[9], 21, -343485551);
    x[0] = add(a, x[0]); x[1] = add(b, x[1]); x[2] = add(c, x[2]); x[3] = add(d, x[3]);
  }
  function md51(s) {
    let txt = "";
    const n = s.length;
    const state = [1732584193, -271733879, -1732584194, 271733878];
    let i;
    for (i = 64; i <= n; i += 64) md5cycle(state, md5blk(s.substring(i - 64, i)));
    s = s.substring(i - 64);
    const tail = new Array(16).fill(0);
    for (i = 0; i < s.length; i++) tail[i >> 2] |= s.charCodeAt(i) << ((i % 4) << 3);
    tail[i >> 2] |= 0x80 << ((i % 4) << 3);
    if (i > 55) { md5cycle(state, tail); tail.fill(0); }
    tail[14] = n * 8;
    md5cycle(state, tail);
    return state;
  }
  function utf8Encode(s) { return unescape(encodeURIComponent(s)); }
  return hex(md51(utf8Encode(str)));
}

export default function MD5Generator() {
  const [input, setInput] = useState("");
  const [uppercase, setUppercase] = useState(false);
  const [copied, setCopied] = useState("");
  const [history, setHistory] = useState([]);

  const hash = input ? md5(input) : "";
  const display = uppercase ? hash.toUpperCase() : hash;

  function copyValue(label, value) {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => { setCopied(label); setTimeout(() => setCopied(""), 2000); });
  }

  function addToHistory() {
    if (!input || !hash) return;
    setHistory((h) => [{ text: input.slice(0, 30), hash: display, time: new Date().toLocaleTimeString() }, ...h].slice(0, 10));
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔒 MD5 Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate MD5 hash instantly. Check file integrity, verify downloads, hash passwords (for learning). Browser-only, 100% private — nothing sent to server.</p>

      <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginTop: 20 }}>Enter text to hash:
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type text... e.g. hello world" style={{ width: "100%", minHeight: 110, marginTop: 6, padding: 14, borderRadius: 16, border: "1px solid #e2e8f0", background: "#fff", fontSize: 14, lineHeight: 1.6 }} />
      </label>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
        <label style={{ fontSize: 13 }}><input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} /> UPPERCASE hash</label>
        <button onClick={() => setInput("hello world")} style={{ padding: "10px 14px", borderRadius: 10, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Try "hello world"</button>
        <button onClick={() => setInput("")} style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e2e8f0", fontWeight: 700, fontSize: 12 }}>Clear</button>
      </div>

      {hash && (
        <div style={{ background: "#0f172a", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>MD5 HASH • 32 chars • Live — updates as you type</span>
            <button onClick={() => { copyValue("main", display); addToHistory(); }} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied === "main" ? "✓ Copied!" : "📋 Copy Hash"}</button>
          </div>
          <div style={{ color: "#e2e8f0", fontSize: 16, fontWeight: 700, wordBreak: "break-all", marginTop: 10, fontFamily: "monospace" }}>{display}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 8 }}>Input: {input.length} chars • {new Blob([input]).size} bytes</div>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Recent Hashes:</div>
          {history.map((h, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid #f8fafc", fontSize: 12 }}>
              <span style={{ fontFamily: "monospace", wordBreak: "break-all" }}>"{h.text}" → {h.hash}</span>
              <button onClick={() => copyValue(`h${i}`, h.hash)} style={{ padding: "6px 10px", borderRadius: 8, background: "#f1f5f9", fontWeight: 700, fontSize: 11 }}>{copied === `h${i}` ? "✓" : "Copy"}</button>
            </div>
          ))}
        </div>
      )}

      <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 16, padding: 14, marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
        ⚠️ <b>MD5 is NOT secure for passwords.</b> Use bcrypt / SHA-256 for real security. MD5 is fine for checksums and file verification only.
      </div>
    </main>
  );
}
