import { useState } from "react";

const PRESETS = {
  travel: ["travel", "wanderlust", "travelgram", "travelphotography", "travelblogger", "instatravel", "passportready", "travelholic", "traveltheworld", "roamtheplanet"],
  food: ["foodie", "foodlover", "foodphotography", "instafood", "foodblogger", "foodstagram", "yummy", "foodporn", "homecooking", "foodiesofinstagram"],
  fitness: ["fitness", "gym", "workout", "fitnessmotivation", "gymlife", "fitfam", "training", "healthylifestyle", "gymmotivation", "fitnessjourney"],
  business: ["business", "entrepreneur", "smallbusiness", "success", "startup", "marketing", "businessowner", "hustle", "money", "branding"],
  fashion: ["fashion", "style", "ootd", "fashionista", "outfitoftheday", "fashionblogger", "styleinspo", "vintage", "streetstyle", "fashionweek"],
  tech: ["tech", "technology", "coding", "developer", "programming", "webdeveloper", "ai", "innovation", "software", "techlife"],
  photography: ["photography", "photooftheday", "photographer", "naturephotography", "portrait", "photoshoot", "capture", "photo", "instaphoto", "visualart"],
  pakistan: ["pakistan", "pakistani", "lahore", "karachi", "islamabad", "peshawar", "waziristan", "wana", "pakistanifood", "explorepakistan"],
  reels: ["reels", "reelsinstagram", "reelitfeelit", "viralreels", "trendingreels", "reelsvideo", "explorepage", "viral", "trending", "foryou"],
  motivation: ["motivation", "motivationalquotes", "inspiration", "mindset", "goals", "successmindset", "nevergiveup", "believe", "dreambig", "positivity"],
};

export default function HashtagGenerator() {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("travel");
  const [count, setCount] = useState(15);
  const [tags, setTags] = useState([]);
  const [copied, setCopied] = useState(false);

  function generate() {
    const base = topic.trim().toLowerCase().replace(/[^a-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
    const fromTopic = base.map((w) => w.replace(/[^a-z0-9]/g, "")).filter((w) => w.length > 1);
    const preset = PRESETS[category] || [];
    const extra = ["viral", "trending", "explorepage", "foryou", "instagood", "love", "instadaily", "followme"];
    const all = [...new Set([...fromTopic, ...preset, ...extra, ...fromTopic.map((w) => w + "life"), ...fromTopic.map((w) => "daily" + w)])];
    const shuffled = [...all].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, count);
    setTags(picked);
    setCopied(false);
  }

  function copyAll() {
    if (!tags.length) return;
    navigator.clipboard.writeText(tags.map((t) => "#" + t).join(" ")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }

  function toggleTag(t) {
    setTags(tags.filter((x) => x !== t));
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>#️⃣ Hashtag Generator</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Generate viral hashtags for Instagram, TikTok, YouTube, Reels. Pick topic + category, copy all in one click. Browser-only, 100% private.</p>

      <div style={{ marginTop: 20, background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700 }}>Your Topic / Keyword:
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. travel in Wana, homemade food, gym workout..." style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0", marginTop: 6, fontSize: 14 }} />
        </label>
        <div style={{ fontSize: 13, fontWeight: 700, marginTop: 14 }}>Category:</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          {Object.keys(PRESETS).map((c) => (
            <button key={c} onClick={() => setCategory(c)} style={{ padding: "8px 12px", borderRadius: 999, background: category === c ? "#000" : "#f1f5f9", color: category === c ? "#fff" : "#000", fontWeight: 700, fontSize: 12, textTransform: "capitalize" }}>{c}</button>
          ))}
        </div>
        <label style={{ display: "block", fontSize: 13, marginTop: 14 }}>How many hashtags? <b>{count}</b>
          <input type="range" min="5" max="30" value={count} onChange={(e) => setCount(parseInt(e.target.value))} style={{ width: "100%" }} />
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          <button onClick={generate} style={{ flex: "1 1 160px", padding: 14, borderRadius: 12, background: "#000", color: "#fff", fontWeight: 700 }}>Generate Hashtags →</button>
          <button onClick={copyAll} disabled={!tags.length} style={{ flex: "1 1 140px", padding: 14, borderRadius: 12, background: "#f59e0b", color: "#fff", fontWeight: 700 }}>{copied ? "✓ Copied!" : "📋 Copy All"}</button>
        </div>
      </div>

      {tags.length > 0 ? (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>{tags.length} hashtags — tap any tag to remove it:</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
            {tags.map((t) => (
              <button key={t} onClick={() => toggleTag(t)} title="Tap to remove" style={{ padding: "8px 12px", borderRadius: 999, background: "#ecfdf5", border: "1px solid #a7f3d0", fontWeight: 700, fontSize: 13, color: "#065f46" }}>#{t} ✕</button>
            ))}
          </div>
          <div style={{ marginTop: 14, padding: 12, background: "#f8fafc", borderRadius: 10, fontSize: 13, lineHeight: 1.7, wordBreak: "break-word" }}>{tags.map((t) => "#" + t).join(" ")}</div>
        </div>
      ) : (
        <div style={{ background: "#fff", border: "1px solid #f1f5f9", borderRadius: 16, padding: 40, marginTop: 12, textAlign: "center", color: "#999", fontSize: 13 }}>Enter a topic + press Generate Hashtags</div>
      )}
    </main>
  );
      }
