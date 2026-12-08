import { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [result, setResult] = useState(null);

  function calc() {
    let hCm = 0;
    if (heightUnit === "cm") hCm = parseFloat(height);
    else if (heightUnit === "ft") hCm = (parseFloat(feet || 0) * 12 + parseFloat(inches || 0)) * 2.54;
    else hCm = parseFloat(height) * 100;

    let wKg = weightUnit === "kg" ? parseFloat(weight) : parseFloat(weight) * 0.453592;

    if (!hCm || !wKg || hCm <= 0 || wKg <= 0) { setResult({ error: "Enter valid height and weight." }); return; }
    const hM = hCm / 100;
    const bmi = wKg / (hM * hM);
    let category = "", color = "", advice = "";
    if (bmi < 16) { category = "Severely Underweight"; color = "#3b82f6"; advice = "Please consult a doctor. Eat calorie-rich healthy foods."; }
    else if (bmi < 18.5) { category = "Underweight"; color = "#0ea5e9"; advice = "Eat more protein, nuts, milk, healthy fats. Gain gradually."; }
    else if (bmi < 25) { category = "Normal / Healthy ✅"; color = "#10b981"; advice = "Great! Keep balanced diet + daily walk / exercise."; }
    else if (bmi < 30) { category = "Overweight"; color = "#f59e0b"; advice = "Reduce sugar, oily food. Walk 30 min daily."; }
    else if (bmi < 35) { category = "Obese (Class 1)"; color = "#f97316"; advice = "Consult doctor / diet plan. Start small daily exercise."; }
    else { category = "Obese (Class 2+)"; color = "#ef4444"; advice = "Please see a doctor for a safe weight-loss plan."; }

    const normalMin = 18.5 * hM * hM;
    const normalMax = 24.9 * hM * hM;
    setResult({ bmi, category, color, advice, normalMin, normalMax, hCm, wKg });
  }

  const pos = result && !result.error ? Math.min(100, Math.max(0, ((result.bmi - 14) / (40 - 14)) * 100)) : 0;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>⚖️ BMI Calculator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Calculate Body Mass Index. Know if you are underweight, healthy, or overweight. Free, private, browser-only. For adults 18+.</p>

      <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Height
              <select value={heightUnit} onChange={(e) => setHeightUnit(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
                <option value="cm">cm</option><option value="ft">feet / inches</option><option value="m">meters</option>
              </select>
            </label>
            {heightUnit === "ft" ? (
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <input value={feet} onChange={(e) => setFeet(e.target.value)} type="number" placeholder="Feet e.g. 5" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0" }} />
                <input value={inches} onChange={(e) => setInches(e.target.value)} type="number" placeholder="Inches e.g. 8" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0" }} />
              </div>
            ) : (
              <input value={height} onChange={(e) => setHeight(e.target.value)} type="number" placeholder={heightUnit === "cm" ? "e.g. 170" : "e.g. 1.70"} style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
            )}
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 700 }}>Weight
              <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)} style={{ marginLeft: 8, padding: 6, borderRadius: 8 }}>
                <option value="kg">kg</option><option value="lbs">lbs</option>
              </select>
            </label>
            <input value={weight} onChange={(e) => setWeight(e.target.value)} type="number" placeholder="e.g. 70" style={{ width: "100%", padding: 12, marginTop: 6, borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button onClick={() => setGender("male")} style={{ flex: 1, padding: 12, borderRadius: 10, background: gender === "male" ? "#000" : "#fff", color: gender === "male" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>👨 Male</button>
          <button onClick={() => setGender("female")} style={{ flex: 1, padding: 12, borderRadius: 10, background: gender === "female" ? "#000" : "#fff", color: gender === "female" ? "#fff" : "#000", border: "1px solid #e2e8f0", fontWeight: 700 }}>👩 Female</button>
          <input value={age} onChange={(e) => setAge(e.target.value)} type="number" placeholder="Age (optional)" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e2e8f0" }} />
        </div>
        <button onClick={calc} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Calculate BMI →</button>
      </div>

      {result?.error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 12, marginTop: 12, fontSize: 13, color: "#dc2626" }}>{result.error}</div>}

      {result && !result.error && (
        <>
          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 20, marginTop: 12, textAlign: "center" }}>
            <div style={{ fontSize: 12, color: "#888" }}>YOUR BMI</div>
            <div style={{ fontSize: 48, fontWeight: 800, color: result.color }}>{result.bmi.toFixed(1)}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: result.color }}>{result.category}</div>
            <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>{result.advice}</div>
            <div style={{ marginTop: 16, position: "relative", height: 12, borderRadius: 999, background: "linear-gradient(to right, #3b82f6 0%, #0ea5e9 20%, #10b981 35%, #10b981 55%, #f59e0b 70%, #f97316 85%, #ef4444 100%)" }}>
              <div style={{ position: "absolute", left: `${pos}%`, top: -4, width: 20, height: 20, borderRadius: 999, background: "#000", border: "2px solid #fff", transform: "translateX(-50%)" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#888", marginTop: 6 }}><span>14</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
            <div style={{ fontSize: 13, marginTop: 12, background: "#f8fafc", padding: 10, borderRadius: 10 }}>Healthy weight for your height: <b>{result.normalMin.toFixed(1)} – {result.normalMax.toFixed(1)} kg</b></div>
          </div>
          <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12, fontSize: 13, lineHeight: 1.7 }}>
            <div style={{ fontWeight: 700 }}>BMI Chart:</div>
            <div>Below 18.5 — Underweight • 18.5–24.9 — Normal ✅ • 25–29.9 — Overweight • 30+ — Obese</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 6 }}>BMI is a guide only. Muscle, age, pregnancy affect it. For medical advice, see a doctor.</div>
          </div>
        </>
      )}
    </main>
  );
}
