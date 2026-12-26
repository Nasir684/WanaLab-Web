import { useState } from "react";
export default function HashtagAnalyzer(){
  const [text,setText]=useState("");const [copied,setCopied]=useState(false);
  const tags=text.match(/#[\p{L}\p{N}_]+/gu)||[];
  const unique=[...new Set(tags.map(t=>t.toLowerCase()))];
  const dup=tags.length-unique.length;
  const long=unique.filter(t=>t.length>25);
  const score=!tags.length?0:Math.max(0,100-Math.abs(tags.length-12)*4-dup*10-long.length*5);
  function copy(){navigator.clipboard.writeText(unique.join(" ")).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000)})}
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>📈 Hashtag Analyzer</h1>
    <p style={{color:"#666",fontSize:14}}>Paste Instagram / TikTok caption. Check count, duplicates, score.</p>
    <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste caption with #hashtags..." style={{width:"100%",minHeight:150,marginTop:16,padding:14,borderRadius:16,border:"1px solid #e2e8f0",boxSizing:"border-box",fontSize:14}}/>
    {tags.length>0&&<div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:12}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10,textAlign:"center"}}>
        {[["Score",score+"/100"],["Total",tags.length],["Unique",unique.length],["Duplicates",dup]].map(([k,v])=><div key={k} style={{background:"#f8fafc",borderRadius:12,padding:14}}><div style={{fontSize:22,fontWeight:800}}>{v}</div><div style={{fontSize:12,color:"#64748b"}}>{k}</div></div>)}
      </div>
      <p style={{fontSize:13,lineHeight:1.6}}>{tags.length<5?"⚠️ Too few. Use 8-15 relevant hashtags.":tags.length>25?"⚠️ Too many. Instagram limit 30, best 8-15.":"✅ Good hashtag count."}{dup>0?" Remove duplicates.":""}{long.length?" Some hashtags too long.":""}</p>
      <div style={{background:"#f8fafc",borderRadius:12,padding:12,fontSize:13,wordBreak:"break-word"}}>{unique.join(" ")}</div>
      <button onClick={copy} style={{width:"100%",marginTop:12,padding:14,borderRadius:12,background:"#000",color:"#fff",fontWeight:700,border:0}}>{copied?"✓ Copied!":"📋 Copy Clean Hashtags"}</button>
    </div>}
  </main>
}
