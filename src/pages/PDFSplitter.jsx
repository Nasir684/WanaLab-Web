import { useState, useEffect } from "react";
export default function PDFSplitter(){
  const [file,setFile]=useState(null);const [pages,setPages]=useState(0);
  const [range,setRange]=useState("1");const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);const [outUrl,setOutUrl]=useState("");
  useEffect(()=>{if(window.PDFLib)return;const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";document.head.appendChild(s)},[]);
  async function onFile(f){
    if(!f)return;setError("");setOutUrl("");setFile(f);
    try{const doc=await window.PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});setPages(doc.getPageCount());setRange("1-"+doc.getPageCount())}
    catch{setError("Could not read PDF. Wait for engine load, or file is protected.")}
  }
  function parseRange(){
    const set=new Set();
    range.split(",").forEach(part=>{
      const [a,b]=part.trim().split("-").map(Number);
      if(a&&b)for(let i=Math.min(a,b);i<=Math.max(a,b);i++)if(i>=1&&i<=pages)set.add(i-1);
      else if(a>=1&&a<=pages)set.add(a-1);
    });
    return [...set].sort((x,y)=>x-y);
  }
  async function split(){
    const idx=parseRange();
    if(!file||!idx.length){setError("Enter valid pages. Example: 1-3,5");return}
    setLoading(true);setError("");
    try{
      const src=await window.PDFLib.PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
      const out=await window.PDFLib.PDFDocument.create();
      const copied=await out.copyPages(src,idx);copied.forEach(p=>out.addPage(p));
      setOutUrl(URL.createObjectURL(new Blob([await out.save()],{type:"application/pdf"})));
    }catch{setError("Split failed. Try another PDF.")}
    finally{setLoading(false)}
  }
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>✂️ PDF Splitter</h1>
    <p style={{color:"#666",fontSize:14}}>Extract pages from PDF. Example 1-3,5. Browser-only, no upload.</p>
    <div style={{marginTop:20,border:"2px dashed #e2e8f0",borderRadius:16,padding:24,textAlign:"center",background:"#fff"}}>
      <div style={{fontSize:36}}>📄</div>
      <label style={{display:"inline-block",marginTop:10,padding:"12px 20px",borderRadius:10,background:"#000",color:"#fff",fontWeight:700,cursor:"pointer"}}>Choose PDF
      <input type="file" accept="application/pdf,.pdf" onChange={e=>onFile(e.target.files[0])} style={{display:"none"}}/></label>
      {file&&<div style={{fontSize:13,marginTop:10}}>{file.name} • {pages} pages</div>}
    </div>
    {error&&<p style={{color:"red",fontSize:14}}>{error}</p>}
    {file&&pages>0&&<div style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:16,marginTop:12}}>
      <label style={{fontSize:13,fontWeight:700}}>Pages to extract:
        <input value={range} onChange={e=>{setRange(e.target.value);setOutUrl("")}} placeholder="1-3,5" style={{width:"100%",padding:12,borderRadius:10,border:"1px solid #e2e8f0",marginTop:6,boxSizing:"border-box"}}/>
      </label>
      <button onClick={split} disabled={loading} style={{width:"100%",marginTop:12,padding:14,borderRadius:12,background:"#dc2626",color:"#fff",fontWeight:700,border:0}}>{loading?"Splitting...":"Split PDF →"}</button>
      {outUrl&&<a href={outUrl} download="wanalab-split.pdf" style={{display:"block",marginTop:12,padding:14,borderRadius:12,background:"#10b981",color:"#fff",fontWeight:700,textAlign:"center",textDecoration:"none"}}>⬇ Download Split PDF</a>}
    </div>}
  </main>
}
