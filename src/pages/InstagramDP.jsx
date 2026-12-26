import { useState } from "react";
export default function InstagramDP(){
  const [user,setUser]=useState("");const [img,setImg]=useState("");const [error,setError]=useState("");
  function clean(v){return v.trim().replace(/^@/,"").replace(/https?:\/\/(www\.)?instagram\.com\//,"").split(/[/?#]/)[0]}
  function load(){
    const u=clean(user);
    if(!u){setError("Enter Instagram username.");return}
    setError("");setImg("https://unavatar.io/instagram/"+encodeURIComponent(u)+"?fallback=false");
  }
  async function download(){
    try{
      const r=await fetch(img);if(!r.ok)throw new Error();
      const b=await r.blob();const a=document.createElement("a");
      a.href=URL.createObjectURL(b);a.download=clean(user)+"-dp.jpg";a.click();
    }catch{window.open(img,"_blank")}
  }
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>📸 Instagram DP Downloader</h1>
    <p style={{color:"#666",fontSize:14}}>Enter public Instagram username, view and download profile picture HD.</p>
    <div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:16}}>
      <input value={user} onChange={e=>setUser(e.target.value)} onKeyDown={e=>e.key==="Enter"&&load()} placeholder="@username or instagram.com/username" style={{width:"100%",padding:14,borderRadius:12,border:"1px solid #e2e8f0",boxSizing:"border-box",fontSize:15}}/>
      <button onClick={load} style={{width:"100%",marginTop:12,padding:14,borderRadius:12,background:"linear-gradient(135deg,#e1306c,#833ab4)",color:"#fff",fontWeight:700,border:0}}>Get Profile Picture →</button>
      {error&&<p style={{color:"red",fontSize:14}}>{error}</p>}
      {img&&<div style={{textAlign:"center",marginTop:16}}>
        <img src={img} alt="Instagram DP" onError={()=>setError("DP not found. Check username, account must be public.")} style={{width:260,height:260,objectFit:"cover",borderRadius:24}}/>
        <button onClick={download} style={{display:"block",width:"100%",marginTop:12,padding:14,borderRadius:12,background:"#000",color:"#fff",fontWeight:700,border:0}}>⬇ Download DP</button>
        <a href={"https://instagram.com/"+clean(user)} target="_blank" rel="noreferrer" style={{display:"block",marginTop:10,fontSize:13}}>Open @{clean(user)} on Instagram</a>
      </div>}
    </div>
  </main>
}
