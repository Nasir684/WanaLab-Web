import { useState } from "react";
export default function BioGenerator(){
  const [name,setName]=useState("");const [role,setRole]=useState("Creator");const [city,setCity]=useState("Wana, Pakistan");
  const [bios,setBios]=useState([]);const [copied,setCopied]=useState("");
  function generate(){
    const n=name.trim()||"Your Name",r=role.trim()||"Creator",c=city.trim();
    setBios([
      `✨ ${n}\n🚀 ${r}\n📍 ${c}\n💡 Wana Based, Global Built`,
      `${r} | ${n}\nDream • Build • Repeat ✨\n📍 ${c}`,
      `👋 ${n}\n🎯 ${r}\n📩 DM for collab\n📍 ${c}`,
      `🔥 ${r}\n✨ Creating daily\n🌍 ${c} → World`,
      `${n} ✦ ${r}\nSmall town, big dreams 🚀`,
      `📸 ${r}\n❤️ Family | 💼 Work | ✨ Life\n📍 ${c}`,
    ]);
  }
  function copy(t){navigator.clipboard.writeText(t).then(()=>{setCopied(t);setTimeout(()=>setCopied(""),2000)})}
  const inp={width:"100%",padding:12,borderRadius:10,border:"1px solid #e2e8f0",boxSizing:"border-box",marginTop:6};
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>✍️ Bio Generator</h1>
    <p style={{color:"#666",fontSize:14}}>Instagram bio in one tap. Instagram limit 150 characters.</p>
    <div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:16,display:"grid",gap:12}}>
      <label style={{fontSize:13,fontWeight:700}}>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Nasir Khan" style={inp}/></label>
      <label style={{fontSize:13,fontWeight:700}}>Profession / Role<input value={role} onChange={e=>setRole(e.target.value)} placeholder="Creator, Student, Freelancer" style={inp}/></label>
      <label style={{fontSize:13,fontWeight:700}}>City<input value={city} onChange={e=>setCity(e.target.value)} style={inp}/></label>
      <button onClick={generate} style={{padding:14,borderRadius:12,background:"linear-gradient(135deg,#e1306c,#833ab4)",color:"#fff",fontWeight:700,border:0}}>Generate Bios →</button>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:12,marginTop:12}}>
      {bios.map(b=><div key={b} style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16}}>
        <div style={{whiteSpace:"pre-wrap",fontSize:14,lineHeight:1.6}}>{b}</div>
        <div style={{fontSize:11,color:b.length<=150?"#10b981":"#ef4444",marginTop:8}}>{b.length}/150 chars</div>
        <button onClick={()=>copy(b)} style={{width:"100%",marginTop:10,padding:10,borderRadius:10,background:"#000",color:"#fff",fontWeight:700,border:0}}>{copied===b?"✓ Copied!":"📋 Copy Bio"}</button>
      </div>)}
    </div>
  </main>
}
