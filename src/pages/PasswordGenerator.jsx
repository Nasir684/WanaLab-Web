import { useState, useCallback } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [passwords, setPasswords] = useState([]);
  const [copied, setCopied] = useState("");
  const [strength, setStrength] = useState("");

  function generateOne() {
    let chars = "";
    let upperSet = excludeSimilar ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowerSet = excludeSimilar ? "abcdefghjkmnpqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz";
    let numSet = excludeSimilar ? "23456789" : "0123456789";
    let symSet = "!@#$%^&*()-_=+[]{}<>?";
    if (upper) chars += upperSet;
    if (lower) chars += lowerSet;
    if (numbers) chars += numSet;
    if (symbols) chars += symSet;
    if (!chars) return "";
    const arr = new Uint32Array(length);
    window.crypto.getRandomValues(arr);
    let pwd = "";
    for (let i = 0; i < length; i++) pwd += chars[arr[i] % chars.length];
    return pwd;
  }

  function calcStrength(pwd) {
    let score = 0;
    if (pwd.length >= 12) score += 2; else if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    if (score >= 5) return { label: "Very Strong 💪", color: "#10b981" };
    if (score >= 4) return { label: "Strong ✅", color: "#22c55e" };
    if (score >= 3) return { label: "Medium ⚠️", color: "#f59e0b" };
    return { label: "Weak ❌", color: "#ef4444" };
  }

  function generate() {
    const list = [];
    for (let i = 0; i < 5; i++) list.push(generateOne());
    setPasswords(list);
    setStrength(calcStrength(list[0]).label);
    setCopied("");
  }

  function copyPwd(p) {
    navigator.clipboard.writeText(p).then(() => { setCopied(p); setTimeout(() => setCopied(""), 2000); });
  }

  const strengthInfo = passwords.length ? calcStrength(passwords[0]) : null;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔑 Password Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate strong, random passwords. No password is saved or sent anywhere — 100% in your browser, private. Use a different password for every site.</p>

      <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 700 }}>Length: {length} characters
          <input type="range" min="6" max="50" value={length} onChange={(e) => setLength(parseInt(e.target.value))} style={{ width: "100%" }} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12, fontSize: 13 }}>
          <label style={{ padding: 10, background: "#f8fafc", borderRadius: 10 }}><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> ABC Uppercase</label>
          <label style={{ padding: 10, background: "#f8fafc", borderRadius: 10 }}><input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} /> abc Lowercase</label>
          <label style={{ padding: 10, background: "#f8fafc", borderRadius: 10 }}><input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} /> 123 Numbers</label>
          <label style={{ padding: 10, background: "#f8fafc", borderRadius: 10 }}><input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} /> !@# Symbols</label>
        </div>
        <label style={{ display: "block", fontSize: 13, marginTop: 10 }}><input type="checkbox" checked={excludeSimilar} onChange={(e) => setExcludeSimilar(e.target.checked)} /> Exclude similar (0 O, 1 l I) — easier to read</label>
        <button onClick={generate} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Generate 5 Passwords →</button>
      </div>

      {passwords.length > 0 && (
        <>
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, fontWeight: 700, color: strengthInfo.color }}>
            Strength: {strengthInfo.label} • Length {length} • Crack time: {length >= 16 ? "Centuries" : length >= 12 ? "Years" : "Hours/Days"} (estimated)
          </div>
          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
            {passwords.map((p, i) => (
              <div key={i} style={{ background: "#fff", border: i === 0 ? "2px solid #10b981" : "1px solid #f1f5f9", borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 700, wordBreak: "break-all" }}>{i === 0 ? "⭐ " : ""}{p}</span>
                <button onClick={() => copyPwd(p)} style={{ padding: "10px 14px", borderRadius: 10, background: copied === p ? "#10b981" : "#000", color: "#fff", fontWeight: 700, whiteSpace: "nowrap" }}>{copied === p ? "✓ Copied!" : "📋 Copy"}</button>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#888", marginTop: 10, textAlign: "center" }}>Never share passwords. Save them in your phone's password manager, not in screenshots.</div>
        </>
      )}
      {!passwords.length && <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 40, marginTop: 12, textAlign: "center", color: "#999", fontSize: 13 }}>Press Generate to create 5 strong passwords</div>}
    </main>
  );
}
