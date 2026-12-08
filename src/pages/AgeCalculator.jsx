import { useState } from "react";

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split("T")[0]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function calc() {
    setError(""); setResult(null);
    if (!dob) { setError("Select your date of birth."); return; }
    const birth = new Date(dob + "T00:00:00");
    const target = new Date(targetDate + "T00:00:00");
    if (birth > target) { setError("Date of birth cannot be after target date."); return; }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) { years--; months += 12; }

    const diffMs = target - birth;
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Next birthday
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < target) nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    const daysToNext = Math.ceil((nextBday - target) / (1000 * 60 * 60 * 24));
    const isToday = birth.getMonth() === target.getMonth() && birth.getDate() === target.getDate();

    const zodiac = getZodiac(birth);
    const dayOfWeek = birth.toLocaleDateString("en-US", { weekday: "long" });

    setResult({ years, months, days, totalDays, totalHours, totalMinutes, totalSeconds, totalWeeks, totalMonths, nextBday, daysToNext, isToday, zodiac, dayOfWeek, birth, target });
  }

  function getZodiac(d) {
    const m = d.getMonth() + 1, day = d.getDate();
    if ((m === 3 && day >= 21) || (m === 4 && day <= 19)) return "Aries ♈";
    if ((m === 4 && day >= 20) || (m === 5 && day <= 20)) return "Taurus ♉";
    if ((m === 5 && day >= 21) || (m === 6 && day <= 20)) return "Gemini ♊";
    if ((m === 6 && day >= 21) || (m === 7 && day <= 22)) return "Cancer ♋";
    if ((m === 7 && day >= 23) || (m === 8 && day <= 22)) return "Leo ♌";
    if ((m === 8 && day >= 23) || (m === 9 && day <= 22)) return "Virgo ♍";
    if ((m === 9 && day >= 23) || (m === 10 && day <= 22)) return "Libra ♎";
    if ((m === 10 && day >= 23) || (m === 11 && day <= 21)) return "Scorpio ♏";
    if ((m === 11 && day >= 22) || (m === 12 && day <= 21)) return "Sagittarius ♐";
    if ((m === 12 && day >= 22) || (m === 1 && day <= 19)) return "Capricorn ♑";
    if ((m === 1 && day >= 20) || (m === 2 && day <= 18)) return "Aquarius ♒";
    return "Pisces ♓";
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>🎂 Age Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate exact age in years, months, days, hours, minutes. Next birthday countdown. Free, private, browser-only.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Date of Birth:
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
          <label style={{ fontSize: 13, fontWeight: 700 }}>Calculate age on (default today):
            <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </label>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <button onClick={() => setDob("2000-01-01")} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Try 1 Jan 2000</button>
          <button onClick={() => setDob("2010-06-15")} style={{ padding: "8px 12px", borderRadius: 999, background: "#f1f5f9", fontWeight: 700, fontSize: 12 }}>Try 15 Jun 2010</button>
        </div>
        <button onClick={calc} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Calculate Age →</button>
      </div>

      {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, color: "#dc2626" }}>{error}</div>}

      {result && (
        <>
          {result.isToday && <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 12, padding: 14, marginTop: 12, textAlign: "center", fontSize: 16, fontWeight: 800 }}>🎉 Happy Birthday! You turn {result.years} today!</div>}
          <div style={{ background: "#0f172a", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
            <div style={{ color: "#94a3b8", fontSize: 12, fontWeight: 700 }}>YOUR AGE</div>
            <div style={{ color: "#fff", fontSize: 32, fontWeight: 800, marginTop: 6 }}>{result.years} years, {result.months} months, {result.days} days</div>
            <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 6 }}>Born {result.birth.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} ({result.dayOfWeek}) • {result.zodiac}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 12 }}>
            {[
              { label: "Total Months", value: result.totalMonths.toLocaleString() },
              { label: "Total Weeks", value: result.totalWeeks.toLocaleString() },
              { label: "Total Days", value: result.totalDays.toLocaleString() },
              { label: "Total Hours", value: result.totalHours.toLocaleString() },
              { label: "Total Minutes", value: result.totalMinutes.toLocaleString() },
              { label: "Total Seconds", value: result.totalSeconds.toLocaleString() },
            ].map((s) => (
              <div key={s.label} style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "#888" }}>{s.label}</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13, lineHeight: 1.7 }}>
            <div style={{ fontWeight: 700 }}>🎂 Next Birthday:</div>
            <div>{result.daysToNext === 0 ? "Today!" : `${result.nextBday.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} — in ${result.daysToNext} days`}. You will turn {result.years + 1}.</div>
          </div>
        </>
      )}
    </main>
  );
}
