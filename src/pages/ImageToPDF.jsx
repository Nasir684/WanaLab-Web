import { useState, useEffect } from "react";
export default function ImageToPDF(){
  const [files,setFiles]=useState([]);const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);const [outUrl,setOutUrl]=useState("");
  useEffect(()=>{if(window.PDFLib)return;const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";document.head.appendChild(s)},[]);
  function onFiles(list){
    const imgs=[...list].filter(f=>f.type.startsWith("image/"));
    if(!imgs.length){setError("Select JPG or PNG images.");return}
    setError("");setOutUrl("");setFiles(old=>[...old,...imgs]);
  }
  async function toJpegBytes(file){
    const bmp=await createImageBitmap(file);
    const c=document.createElement("canvas");c.width=bmp.width;c.height=bmp.height;
    const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(bmp,0,0);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",0.92));
    return {bytes:await blob.arrayBuffer(),w:bmp.width,h:bmp.height};
  }
  async function convert(){
    if(!files.length){setError("Select images first.");return}
    if(!window.PDFLib){setError("Engine loading, wait few seconds.");return}
    setLoading(true);setError("");
    try{
      const doc=await window.PDFLib.PDFDocument.create();
      for(const f of files){
        const {bytes,w,h}=await toJpegBytes(f);
        const img=await doc.embedJpg(bytes);
        const landscape=w>h;
        const page=doc.addPage(landscape?[842,595]:[595,842]);
        const scale=Math.min((page.getWidth()-40)/w,(page.getHeight()-40)/h);
        page.drawImage(img,{x:(page.getWidth()-w*scale)/2,y:(page.getHeight()-h*scale)/2,width:w*scale,height:h*scale});
      }
      setOutUrl(URL.createObjectURL(new Blob([await doc.save()],{type:"application/pdf"})));
    }catch{setError("Convert failed. Try JPG/PNG images.")}
    finally{setLoading(false)}
  }
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>🖼️ Image to PDF</h1>
    <p style={{color:"#666",fontSize:14}}>Convert JPG, PNG, WEBP images to one PDF. One image per page. Browser-only.</p>
    <div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();onFiles(e.dataTransfer.files)}} style={{marginTop:20,border:"2px dashed #e2e8f0",borderRadius:16,padding:24,textAlign:"center",background:"#fff"}}>
      <div style={{fontSize:36}}>🖼️</div>
      <label style={{display:"inline-block",marginTop:10,padding:"12px 20px",borderRadius:10,background:"#000",color:"#fff",fontWeight:700,cursor:"pointer"}}>Choose Images
      <input type="file" accept="image/*" multiple onChange={e=>onFiles(e.target.files)} style={{display:"none"}}/></label>
      <div style={{fontSize:12,color:"#888",marginTop:8}}>{files.length} image{files.length===1?"":"s"} selected</div>
    </div>
    {error&&<p style={{color:"red",fontSize:14}}>{error}</p>}
    {files.length>0&&<div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:12}}>
      {files.map((f,i)=><div key={f.name+i} style={{display:"flex",justifyContent:"space-between",gap:8,padding:"8px 0",borderBottom:"1px solid #f8fafc",fontSize:13}}><span style={{wordBreak:"break-all"}}>{i+1}. {f.name}</span><button onClick={()=>{setFiles(files.filter((_,x)=>x!==i));setOutUrl("")}} style={{border:0,background:"#fee2e2",color:"#dc2626",borderRadius:8,padding:"4px 10px",fontWeight:700}}>✕</button></div>)}
      <button onClick={convert} disabled={loading} style={{width:"100%",marginTop:14,padding:14,borderRadius:12,background:"#dc2626",color:"#fff",fontWeight:700,border:0}}>{loading?"Converting...":"Convert to PDF →"}</button>
      {outUrl&&<a href={outUrl} download="wanalab-images.pdf" style={{display:"block",marginTop:12,padding:14,borderRadius:12,background:"#10b981",color:"#fff",fontWeight:700,textAlign:"center",textDecoration:"none"}}>⬇ Download PDF</a>}
    </div>}
  </main>
}
