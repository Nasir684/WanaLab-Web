import { useState, useEffect } from "react";
export default function PDFToImage(){
  const [file,setFile]=useState(null);const [images,setImages]=useState([]);
  const [error,setError]=useState("");const [loading,setLoading]=useState(false);const [ready,setReady]=useState(false);
  useEffect(()=>{
    if(window.pdfjsLib){setReady(true);return}
    const s=document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";setReady(true)};
    s.onerror=()=>setError("PDF engine failed to load. Reload page.");
    document.head.appendChild(s);
  },[]);
  async function convert(){
    if(!file){setError("Select a PDF first.");return}
    if(!ready){setError("Engine loading, wait few seconds.");return}
    setLoading(true);setError("");setImages([]);
    try{
      const pdf=await window.pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
      const out=[];
      for(let i=1;i<=pdf.numPages;i++){
        const page=await pdf.getPage(i);
        const viewport=page.getViewport({scale:2});
        const c=document.createElement("canvas");c.width=viewport.width;c.height=viewport.height;
        await page.render({canvasContext:c.getContext("2d"),viewport}).promise;
        out.push({page:i,url:c.toDataURL("image/png")});
        setImages([...out]);
      }
    }catch{setError("Convert failed. PDF may be protected or damaged.")}
    finally{setLoading(false)}
  }
  return <main style={{maxWidth:900,margin:"0 auto",padding:16}}>
    <h1>📄 PDF to Image</h1>
    <p style={{color:"#666",fontSize:14}}>Convert every PDF page to PNG image. Browser-only, no upload.</p>
    <div style={{marginTop:20,border:"2px dashed #e2e8f0",borderRadius:16,padding:24,textAlign:"center",background:"#fff"}}>
      <div style={{fontSize:36}}>📄</div>
      <label style={{display:"inline-block",marginTop:10,padding:"12px 20px",borderRadius:10,background:"#000",color:"#fff",fontWeight:700,cursor:"pointer"}}>Choose PDF
      <input type="file" accept="application/pdf,.pdf" onChange={e=>{setFile(e.target.files[0]);setImages([]);setError("")}} style={{display:"none"}}/></label>
      <div style={{fontSize:12,color:"#888",marginTop:8}}>{file?file.name:ready?"Select one PDF":"Loading PDF engine..."}</div>
    </div>
    {error&&<p style={{color:"red",fontSize:14}}>{error}</p>}
    {file&&<button onClick={convert} disabled={loading||!ready} style={{width:"100%",marginTop:12,padding:14,borderRadius:12,background:loading||!ready?"#94a3b8":"#dc2626",color:"#fff",fontWeight:700,border:0}}>{loading?`Converting... ${images.length} pages done`:"Convert to Images →"}</button>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12,marginTop:12}}>
      {images.map(img=><div key={img.page} style={{background:"#fff",border:"1px solid #f1f5f9",borderRadius:16,padding:12}}>
        <div style={{fontSize:12,fontWeight:700}}>Page {img.page}</div>
        <img src={img.url} alt={"Page "+img.page} style={{width:"100%",borderRadius:10,marginTop:8}}/>
        <a href={img.url} download={"page-"+img.page+".png"} style={{display:"block",marginTop:10,padding:10,borderRadius:10,background:"#000",color:"#fff",fontWeight:700,textAlign:"center",textDecoration:"none",fontSize:13}}>⬇ Download PNG</a>
      </div>)}
    </div>
  </main>
}
