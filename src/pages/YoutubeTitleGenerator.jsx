import { useState } from "react";
export default function YoutubeTitleGenerator(){
  const [topic,setTopic]=useState("");const [titles,setTitles]=useState([]);const [copied,setCopied]=useState("");
  function generate(){
    const k=topic.trim()||"My Video";
    setTitles([
      `How to ${k} (Step by Step for Beginners)`,
      `${k} - Nobody Tells You This!`,
      `I Tried ${k} for 30 Days - Honest Results`,
      `${k} in 5 Minutes - Complete Guide 2026`,
      `Stop Doing ${k} Wrong! Do This Instead`,
      `${k}: 7 Mistakes Beginners Always Make`,
      `Why ${k} Is Easier Than You Think`,
      `${k} Full Tutorial - Urdu / Hindi`,
      `Rs.0 to Pro: ${k} Challenge`,
      `${k} - Before You Start, Watch This`,
    ]);
  }
  function copy(t){navigator.clipboard.writeText(t).then(()=>{setCopied(t);setTimeout(()=>setCopied(""),2000)})}
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>💡 YouTube Title Generator</h1>
    <p style={{color:"#666",fontSize:14}}>Enter video topic, get 10 click-worthy titles. Keep title under 60 characters best.</p>
    <div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:16}}>
      <input value={topic} onChange={e=>setTopic(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generate()} placeholder="e.g. learn English speaking" style={{width:"100%",padding:14,borderRadius:12,border:"1px solid #e2e8f0",boxSizing:"border-box",fontSize:15}}/>
      <button onClick={generate} style={{width:"100%",marginTop:12,padding:14,borderRadius:12,background:"#ef4444",color:"#fff",fontWeight:700,border:0}}>Generate Titles →</button>
    </div>
    <div style={{display:"grid",gap:10,marginTop:12}}>
      {titles.map((t,i)=><div key={t} style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:14,padding:14,display:"flex",gap:10,alignItems:"center"}}>
        <span style={{fontWeight:800}}>{i+1}.</span>
        <span style={{flex:1,fontSize:14}}>{t}<span style={{color:t.length<=60?"#10b981":"#f59e0b",fontSize:11}}> • {t.length} chars</span></span>
        <button onClick={()=>copy(t)} style={{padding:"8px 12px",borderRadius:8,background:"#000",color:"#fff",fontWeight:700,border:0}}>{copied===t?"✓":"Copy"}</button>
      </div>)}
    </div>
  </main>
}
