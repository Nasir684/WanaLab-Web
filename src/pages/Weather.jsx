import { useEffect, useState } from "react";

const CODES = {
  0: "☀️ Clear sky", 1: "🌤️ Mainly clear", 2: "⛅ Partly cloudy", 3: "☁️ Overcast",
  45: "🌫️ Fog", 48: "🌫️ Depositing fog", 51: "🌦️ Light drizzle", 53: "🌦️ Drizzle",
  55: "🌦️ Dense drizzle", 61: "🌧️ Slight rain", 63: "🌧️ Moderate rain", 65: "🌧️ Heavy rain",
  71: "🌨️ Slight snow", 73: "🌨️ Moderate snow", 75: "🌨️ Heavy snow",
  80: "🌧️ Slight showers", 81: "🌧️ Moderate showers", 82: "🌧️ Violent showers",
  95: "⛈️ Thunderstorm", 96: "⛈️ Thunderstorm + hail", 99: "⛈️ Thunderstorm + heavy hail",
};

export default function Weather() {
  const [city, setCity] = useState("Wana");
  const [query, setQuery] = useState("Wana");
  const [coords, setCoords] = useState({ lat: 32.3, lon: 69.59, name: "Wana", country: "Pakistan" });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("c"); // c or f
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wanalab_weather_history") || "[]"); } catch { return []; }
  });

  const temp = (c) => unit === "c" ? `${Math.round(c)}°C` : `${Math.round(c * 9 / 5 + 32)}°F`;

  async function fetchWeather(lat, lon) {
    setLoading(true); setError("");
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max&timezone=auto&forecast_days=7`);
      const d = await r.json();
      setData(d);
    } catch { setError("Failed to load weather. Check internet and try again."); }
    finally { setLoading(false); }
  }

  async function searchCity(name) {
    if (!name.trim()) return;
    setLoading(true); setError("");
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`);
      const d = await r.json();
      if (!d.results || !d.results.length) { setError("City not found. Try: Wana, Peshawar, Dubai, London"); setLoading(false); return; }
      const c = d.results[0];
      const place = { lat: c.latitude, lon: c.longitude, name: c.name, country: c.country || "" };
      setCoords(place); setCity(c.name);
      fetchWeather(c.latitude, c.longitude);
      const next = [place, ...history.filter((h) => h.name !== place.name)].slice(0, 8);
      setHistory(next);
      localStorage.setItem("wanalab_weather_history", JSON.stringify(next));
    } catch { setError("Search failed. Try again."); setLoading(false); }
  }

  function useMyLocation() {
    if (!navigator.geolocation) { setError("Geolocation not supported on this device."); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const place = { lat: p.coords.latitude, lon: p.coords.longitude, name: "My Location", country: "" };
        setCoords(place); setCity("My Location");
        fetchWeather(p.coords.latitude, p.coords.longitude);
      },
      () => { setError("Location permission denied. Search a city instead."); setLoading(false); }
    );
  }

  useEffect(() => { fetchWeather(coords.lat, coords.lon); }, []);

  const cur = data?.current;
  const daily = data?.daily;
  const hourly = data?.hourly;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🌤️ Weather Checker</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Live weather + 7-day forecast for any city. Free, no sign-up. Data: Open-Meteo.</p>

      <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") searchCity(query); }} placeholder="Search city — Wana, Peshawar, Dubai, London..." style={{ flex: "1 1 240px", minWidth: 0, padding: 14, borderRadius: 12, border: "1px solid #e2e8f0" }} />
        <button onClick={() => searchCity(query)} disabled={loading} style={{ flex: "1 1 120px", padding: "14px 16px", borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>{loading ? "..." : "Search →"}</button>
        <button onClick={useMyLocation} style={{ flex: "1 1 120px", padding: "14px 16px", borderRadius: 12, border: "1px solid #e2e8f0", background: "#fff" }}>📍 My Location</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#666" }}>Unit:</span>
        <button onClick={() => setUnit("c")} style={{ padding: "6px 14px", borderRadius: 999, background: unit === "c" ? "#000" : "#fff", color: unit === "c" ? "#fff" : "#000" }}>°C</button>
        <button onClick={() => setUnit("f")} style={{ padding: "6px 14px", borderRadius: 999, background: unit === "f" ? "#000" : "#fff", color: unit === "f" ? "#fff" : "#000" }}>°F</button>
        {["Wana", "Peshawar", "Islamabad", "Lahore", "Karachi", "Dubai", "London"].map((c) => (
          <button key={c} onClick={() => { setQuery(c); searchCity(c); }} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12 }}>{c}</button>
        ))}
      </div>

      {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

      {cur && (
        <>
          <div style={{ marginTop: 20, background: "linear-gradient(135deg,#0ea5e9,#6366f1)", color: "#fff", borderRadius: 20, padding: 20 }}>
            <div style={{ fontSize: 13, opacity: 0.9 }}>📍 {coords.name}{coords.country ? `, ${coords.country}` : ""} • {new Date().toLocaleDateString()}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
              <div style={{ fontSize: 56, fontWeight: 800 }}>{temp(cur.temperature_2m)}</div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 20 }}>{CODES[cur.weather_code] || "🌤️ Weather"}</div>
                <div style={{ fontSize: 13, opacity: 0.9 }}>Feels like {temp(cur.apparent_temperature)}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 10, marginTop: 16 }}>
              <div style={{ background: "rgba(255,255,255,0.2)", padding: 12, borderRadius: 12 }}><div style={{ fontSize: 11 }}>💧 Humidity</div><div style={{ fontWeight: 700 }}>{cur.relative_humidity_2m}%</div></div>
              <div style={{ background: "rgba(255,255,255,0.2)", padding: 12, borderRadius: 12 }}><div style={{ fontSize: 11 }}>💨 Wind</div><div style={{ fontWeight: 700 }}>{Math.round(cur.wind_speed_10m)} km/h</div></div>
              <div style={{ background: "rgba(255,255,255,0.2)", padding: 12, borderRadius: 12 }}><div style={{ fontSize: 11 }}>🌧️ Rain</div><div style={{ fontWeight: 700 }}>{cur.precipitation} mm</div></div>
              <div style={{ background: "rgba(255,255,255,0.2)", padding: 12, borderRadius: 12 }}><div style={{ fontSize: 11 }}>🧭 Pressure</div><div style={{ fontWeight: 700 }}>{Math.round(cur.pressure_msl)} hPa</div></div>
            </div>
          </div>

          {daily && (
            <>
              <h3 style={{ marginTop: 24 }}>7-Day Forecast</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
                {daily.time.map((t, i) => (
                  <div key={t} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 12, textAlign: "center" }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{new Date(t + "T12:00:00").toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short" })}</div>
                    <div style={{ fontSize: 28, margin: "6px 0" }}>{(CODES[daily.weather_code[i]] || "🌤️").split(" ")[0]}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>{(CODES[daily.weather_code[i]] || "").split(" ").slice(1).join(" ")}</div>
                    <div style={{ fontSize: 13, marginTop: 6, fontWeight: 700 }}>{temp(daily.temperature_2m_max[i])} / {temp(daily.temperature_2m_min[i])}</div>
                    <div style={{ fontSize: 11, color: "#666" }}>🌧️ {daily.precipitation_probability_max?.[i] ?? 0}% • 🌅 {daily.sunrise[i]?.slice(11, 16)} • 🌇 {daily.sunset[i]?.slice(11, 16)}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {hourly && (
            <>
              <h3 style={{ marginTop: 24 }}>Next Hours</h3>
              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
                {hourly.time.slice(0, 24).map((t, i) => (
                  <div key={t} style={{ minWidth: 80, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 14, padding: 10, textAlign: "center" }}>
                    <div style={{ fontSize: 11 }}>{t.slice(11, 16)}</div>
                    <div style={{ fontSize: 22 }}>{(CODES[hourly.weather_code[i]] || "🌤️").split(" ")[0]}</div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{temp(hourly.temperature_2m[i])}</div>
                    <div style={{ fontSize: 11, color: "#666" }}>{hourly.precipitation_probability?.[i] ?? 0}% rain</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {history.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Recent Cities</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {history.map((h) => (
              <button key={h.name} onClick={() => { setQuery(h.name); setCoords(h); fetchWeather(h.lat, h.lon); setCity(h.name); }} style={{ padding: "6px 12px", borderRadius: 999, fontSize: 12 }}>📍 {h.name}</button>
            ))}
          </div>
        </>
      )}
    </main>
  );
  }
