import { useState, useEffect } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [passwords, setPasswords] = useState([]);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  function rand(max) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % max;
  }

  function generateOne() {
    const sets = [];
    if (upper) sets.push(excludeSimilar ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if (lower) sets.push(excludeSimilar ? "abcdefghjkmnpqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz");
    if (numbers) sets.push(excludeSimilar ? "23456789" : "0123456789");
    if (symbols) sets.push("!@#$%^&*()-_=+[]{}<>?");
    if (!sets.length) return "";
    const chars = sets.join("");
    const pwd = sets.map((s) => s[rand(s.length)]);
    while (pwd.length < length) pwd.push(chars[rand(chars.length)]);
    for (let i = pwd.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [pwd[i], pwd[j]] = [pwd[j], pwd[i]];
    }
    return pwd.slice(0, length).join("");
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
    if (!upper && !lower && !numbers && !symbols) {
      setError("Select at least one: Uppercase, Lowercase, Numbers or Symbols.");
      setPasswords([]);
      return;
    }
    setError("");
    setPasswords(Array.from({ length: 5 }, generateOne));
    setCopied("");
  }

  useEffect(() => { generate(); }, []);

  function copyPwd(p) {
    navigator.clipboard.writeText(p).then(() => { setCopied(p); setTimeout(() => setCopied(""), 2000); });
  }

  const strengthInfo = passwords.length ? calcStrength(passwords[0]) : null;
  const option = { padding: 10, background: "#f8fafc", borderRadius: 10 };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🔑 Password Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate strong, random passwords. No password is saved or sent anywhere, 100% in your browser. Use a different password for every site.</p>

      <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <label style={{ display: "block", fontSize: 14, fontWeight: 700 }}>Length: {length} characters
          <input type="range" min="6" max="50" value={length} onChange={(e) => setLength(parseInt(e.target.value))} style={{ width: "100%" }} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 12, fontSize: 13 }}>
          <label style={option}><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> ABC Uppercase</label>
          <label style={option}><input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} /> abc Lowercase</label>
          <label style={option}><input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} /> 123 Numbers</label>
          <label style={option}><input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} /> !@# Symbols</label>
        </div>
        <label style={{ display: "block", fontSize: 13, marginTop: 10 }}><input type="checkbox" checked={excludeSimilar} onChange={(e) => setExcludeSimilar(e.target.checked)} /> Exclude similar (0 O, 1 l I), easier to read</label>
        {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
        <button onClick={generate} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700, border: 0 }}>Generate 5 Passwords →</button>
      </div>

      {passwords.length > 0 && strengthInfo && (
        <>
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, fontWeight: 700, color: strengthInfo.color }}>
            Strength: {strengthInfo.label} • Length {passwords[0].length} • Crack time: {passwords[0].length >= 16 ? "Centuries" : passwords[0].length >= 12 ? "Years" : "Hours/Days"} (estimated)
          </div>
          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
            {passwords.map((p, i) => (
              <div key={p + i} style={{ background: "#fff", border: i === 0 ? "2px solid #10b981" : "1px solid #f1f5f9", borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 700, wordBreak: "break-all" }}>{i === 0 ? "⭐ " : ""}{p}</span>
                <button onClick={() => copyPwd(p)} style={{ padding: "10px 14px", borderRadius: 10, background: copied === p ? "#10b981" : "#000", color: "#fff", fontWeight: 700, whiteSpace: "nowrap", border: 0 }}>{copied === p ? "✓ Copied!" : "📋 Copy"}</button>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#888", marginTop: 10, textAlign: "center" }}>Never share passwords. Save them in a password manager, not in screenshots.</div>
        </>
      )}
    </main>
  );
}
