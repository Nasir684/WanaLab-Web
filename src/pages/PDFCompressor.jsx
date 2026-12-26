import { useState, useEffect } from "react";
export default function PDFCompressor(){
  const [file,setFile]=useState(null);const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);const [outUrl,setOutUrl]=useState("");const [outSize,setOutSize]=useState(0);
  useEffect(()=>{if(window.PDFLib)return;const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";document.head.appendChild(s)},[]);
  async function compress(){
    if(!file){setError("Select a PDF first.");return}
    if(!window.PDFLib){setError("Engine loading, wait few seconds.");return}
    setLoading(true);setError("");setOutUrl("");
    try{
      const doc=await window.PDFLib.PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
      doc.setTitle("");doc.setAuthor("");doc.setSubject("");doc.setKeywords([]);doc.setProducer("WanaLab");doc.setCreator("WanaLab");
      const bytes=await doc.save({useObjectStreams:true,addDefaultPage:false});
      setOutSize(bytes.length);
      setOutUrl(URL.createObjectURL(new Blob([bytes],{type:"application/pdf"})));
    }catch{setError("Compress failed. PDF may be protected or damaged.")}
    finally{setLoading(false)}
  }
  const kb=n=>(n/1024).toFixed(0)+" KB";
  const saved=file&&outSize?Math.max(0,Math.round((1-outSize/file.size)*100)):0;
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>🗜️ PDF Compressor</h1>
    <p style={{color:"#666",fontSize:14}}>Reduce PDF size, remove metadata. Browser-only. Scanned image PDFs shrink less.</p>
    <div style={{marginTop:20,border:"2px dashed #e2e8f0",borderRadius:16,padding:24,textAlign:"center",background:"#fff"}}>
      <div style={{fontSize:36}}>📄</div>
      <label style={{display:"inline-block",marginTop:10,padding:"12px 20px",borderRadius:10,background:"#000",color:"#fff",fontWeight:700,cursor:"pointer"}}>Choose PDF
      <input type="file" accept="application/pdf,.pdf" onChange={e=>{setFile(e.target.files[0]);setOutUrl("");setError("")}} style={{display:"none"}}/></label>
      {file&&<div style={{fontSize:13,marginTop:10}}>{file.name} • {kb(file.size)}</div>}
    </div>
    {error&&<p style={{color:"red",fontSize:14}}>{error}</p>}
    {file&&<div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:12}}>
      <button onClick={compress} disabled={loading} style={{width:"100%",padding:14,borderRadius:12,background:"#dc2626",color:"#fff",fontWeight:700,border:0}}>{loading?"Compressing...":"Compress PDF →"}</button>
      {outUrl&&<><div style={{fontSize:13,fontWeight:700,marginTop:12}}>Original {kb(file.size)} → Compressed {kb(outSize)} • Saved {saved}%</div>
      <a href={outUrl} download="wanalab-compressed.pdf" style={{display:"block",marginTop:12,padding:14,borderRadius:12,background:"#10b981",color:"#fff",fontWeight:700,textAlign:"center",textDecoration:"none"}}>⬇ Download Compressed PDF</a></>}
    </div>}
  </main>
}
