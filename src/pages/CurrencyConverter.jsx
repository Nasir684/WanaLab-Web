import { useState, useEffect } from "react";

const CURRENCIES = [
  { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰", symbol: "Rs" },
  { code: "USD", name: "US Dollar", flag: "🇺🇸", symbol: "$" },
  { code: "EUR", name: "Euro", flag: "🇪🇺", symbol: "€" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧", symbol: "£" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪", symbol: "د.إ" },
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦", symbol: "﷼" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
  { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦", symbol: "$" },
  { code: "AUD", name: "Australian Dollar", flag: "🇦🇺", symbol: "$" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳", symbol: "¥" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵", symbol: "¥" },
  { code: "KWD", name: "Kuwaiti Dinar", flag: "🇰🇼", symbol: "د.ك" },
  { code: "QAR", name: "Qatari Riyal", flag: "🇶🇦", symbol: "﷼" },
];

const FALLBACK_RATES_USD = { USD: 1, PKR: 278, EUR: 0.92, GBP: 0.79, AED: 3.67, SAR: 3.75, INR: 83, CAD: 1.36, AUD: 1.52, CNY: 7.2, JPY: 149, KWD: 0.31, QAR: 3.64 };

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [rates, setRates] = useState(FALLBACK_RATES_USD);
  const [live, setLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((r) => r.json())
      .then((d) => {
        if (d?.rates) {
          setRates(d.rates);
          setLive(true);
          setLastUpdated(new Date().toLocaleString());
        }
      })
      .catch(() => {});
  }, []);

  function convert(amt, f, t) {
    const usdAmount = amt / (rates[f] || 1);
    return usdAmount * (rates[t] || 1);
  }

  const amt = parseFloat(amount) || 0;
  const result = convert(amt, from, to);
  const rate = convert(1, from, to);
  const fromInfo = CURRENCIES.find((c) => c.code === from);
  const toInfo = CURRENCIES.find((c) => c.code === to);

  function swap() {
    setFrom(to);
    setTo(from);
  }

  function copyResult() {
    navigator.clipboard.writeText(`${amt} ${from} = ${result.toFixed(2)} ${to}`).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  const quick = [1, 10, 50, 100, 500, 1000, 10000];

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>💱 Currency Converter</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Convert USD, PKR, EUR, AED, SAR, INR live. {live ? "✅ Live rates" : "Using last rates (offline fallback)"} {lastUpdated && `• Updated ${lastUpdated}`}. Browser-only.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Amount:
          <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" style={{ width: "100%", padding: 14, marginTop: 6, borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 18, fontWeight: 700 }} />
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {quick.map((q) => (
            <button key={q} onClick={() => setAmount(String(q))} style={{ padding: "8px 12px", borderRadius: 999, background: amount === String(q) ? "#000" : "#f1f5f9", color: amount === String(q) ? "#fff" : "#000", fontWeight: 700, fontSize: 12 }}>{q.toLocaleString()}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "flex-end", marginTop: 14 }}>
          <label style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>From:
            <select value={from} onChange={(e) => setFrom(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
            </select>
          </label>
          <button onClick={swap} style={{ padding: "12px 14px", borderRadius: 10, background: "#f59e0b", color: "#fff", fontWeight: 700, border: 0 }}>⇄ Swap</button>
          <label style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>To:
            <select value={to} onChange={(e) => setTo(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
            </select>
          </label>
        </div>

        <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 16, textAlign: "center" }}>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>{fromInfo?.flag} {amt.toLocaleString()} {from} =</div>
          <div style={{ color: "#fff", fontSize: 32, fontWeight: 800, marginTop: 4 }}>{toInfo?.symbol} {result.toLocaleString(undefined, { maximumFractionDigits: 2 })} {to}</div>
          <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>1 {from} = {rate.toFixed(4)} {to} • 1 {to} = {(1 / rate).toFixed(4)} {from}</div>
          <button onClick={copyResult} style={{ marginTop: 12, padding: "10px 16px", borderRadius: 10, background: "#fff", fontWeight: 700, fontSize: 12 }}>{copied ? "✓ Copied!" : "📋 Copy Result"}</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12, fontSize: 12 }}>
          {CURRENCIES.filter((c) => c.code !== from).slice(0, 6).map((c) => (
            <div key={c.code} style={{ background: "#f8fafc", borderRadius: 10, padding: 10, textAlign: "center" }}>
              <div style={{ color: "#888" }}>{c.flag} {c.code}</div>
              <div style={{ fontWeight: 700 }}>{convert(amt, from, c.code).toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "#888", marginTop: 10, textAlign: "center" }}>Rates are indicative, from open exchange API. Banks may charge different rates + fees.</div>
      </div>
    </main>
  );
}
