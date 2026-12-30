// WanaLab v7.3 - 61 Tools - Founder Nasir Khan, Wana
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Translator from './pages/Translator.jsx'
import YoutubeThumbnail from './pages/YoutubeThumbnail.jsx'
import Weather from './pages/Weather.jsx'
import YoutubeTags from './pages/YoutubeTags.jsx'
import ImageCompressor from './pages/ImageCompressor.jsx'
import ImageResizer from './pages/ImageResizer.jsx'
import ImageConverter from './pages/ImageConverter.jsx'
import ImageRotator from './pages/ImageRotator.jsx'
import ImageFlipper from './pages/ImageFlipper.jsx'
import ImageFilters from './pages/ImageFilters.jsx'
import MemeGenerator from './pages/MemeGenerator.jsx'
import Watermark from './pages/Watermark.jsx'
import BackgroundRemover from './pages/BackgroundRemover.jsx'
import OCR from './pages/OCR.jsx'
import CollageMaker from './pages/CollageMaker.jsx'
import WordCounter from './pages/WordCounter.jsx'
import CaseChanger from './pages/CaseChanger.jsx'
import LoremGenerator from './pages/LoremGenerator.jsx'
import JsonFormatter from './pages/JsonFormatter.jsx'
import Base64Encoder from './pages/Base64Encoder.jsx'
import UrlEncoder from './pages/UrlEncoder.jsx'
import TextDifference from './pages/TextDifference.jsx'
import HashtagGenerator from './pages/HashtagGenerator.jsx'
import TextToSpeech from './pages/TextToSpeech.jsx'
import DuplicateRemover from './pages/DuplicateRemover.jsx'
import SlugGenerator from './pages/SlugGenerator.jsx'
import QRGenerator from './pages/QRGenerator.jsx'
import PasswordGenerator from './pages/PasswordGenerator.jsx'
import UUIDGenerator from './pages/UUIDGenerator.jsx'
import ColorPicker from './pages/ColorPicker.jsx'
import RegexTester from './pages/RegexTester.jsx'
import CodeMinifier from './pages/CodeMinifier.jsx'
import JWTDecoder from './pages/JWTDecoder.jsx'
import HTMLFormatter from './pages/HTMLFormatter.jsx'
import CSSFormatter from './pages/CSSFormatter.jsx'
import JSFormatter from './pages/JSFormatter.jsx'
import MD5Generator from './pages/MD5Generator.jsx'
import SHA256Generator from './pages/SHA256Generator.jsx'
import IPFinder from './pages/IPFinder.jsx'
import BMICalculator from './pages/BMICalculator.jsx'
import AgeCalculator from './pages/AgeCalculator.jsx'
import CurrencyConverter from './pages/CurrencyConverter.jsx'
import PercentageCalculator from './pages/PercentageCalculator.jsx'
import EMICalculator from './pages/EMICalculator.jsx'
import DiscountCalculator from './pages/DiscountCalculator.jsx'
import FuelCostCalculator from './pages/FuelCostCalculator.jsx'
import UnitConverter from './pages/UnitConverter.jsx'
import TipCalculator from './pages/TipCalculator.jsx'
import DateCalculator from './pages/DateCalculator.jsx'
import TimeCalculator from './pages/TimeCalculator.jsx'
import PDFMerger from './pages/PDFMerger.jsx'
import PDFSplitter from './pages/PDFSplitter.jsx'
import PDFCompressor from './pages/PDFCompressor.jsx'
import ImageToPDF from './pages/ImageToPDF.jsx'
import PDFToImage from './pages/PDFToImage.jsx'
import InstagramDP from './pages/InstagramDP.jsx'
import HashtagAnalyzer from './pages/HashtagAnalyzer.jsx'
import YoutubeTitleGenerator from './pages/YoutubeTitleGenerator.jsx'
import BioGenerator from './pages/BioGenerator.jsx'

const LOGO='/icon-512.png'
const getAliLink=()=>'https://www.aliexpress.com'
const getAviaLink=(f,t)=>`https://www.aviasales.com/search/${f}${t}`
const getBookingLink=c=>`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(c)}`
const getAmazonLink=()=>'https://www.amazon.com/s?k=best+sellers&tag=wanalabpk-20'

function useGeo(){
  const [geo,setGeo]=useState({city:'Dubai',country:'AE',from:'ISB',loading:true})
  useEffect(()=>{
    const c=localStorage.getItem('wanalab_geo')
    if(c){try{setGeo({...JSON.parse(c),loading:false})}catch{}}
    fetch('https://ipapi.co/json/').then(r=>r.json()).then(d=>{
      const map={PK:'ISB',IN:'DEL',AE:'DXB',SA:'RUH',US:'NYC',GB:'LON',DE:'BER',TR:'IST'}
      const data={city:d.city||'Islamabad',country:d.country_code||'PK',from:map[d.country_code]||'ISB',loading:false}
      setGeo(data);localStorage.setItem('wanalab_geo',JSON.stringify(data))
    }).catch(()=>setGeo(g=>({...g,loading:false})))
  },[])
  return geo
}

const TOOLS=[
{cat:"Featured",name:"Universal Translator",type:"translatetool",desc:"100+ languages • Auto-detect • Voice",icon:"🌐",color:"#8b5cf6",path:"/translator"},
{cat:"Featured",name:"YouTube Thumbnail Downloader",type:"ytthumb",desc:"HD 1080p • All sizes • Download",icon:"▶️",color:"#ef4444",path:"/youtube-thumbnail-downloader"},
{cat:"Featured",name:"Weather Checker",type:"weathertool",desc:"Live weather • 7-day forecast",icon:"🌤️",color:"#0ea5e9",path:"/weather"},
{cat:"Featured",name:"YouTube Tags Extractor",type:"yttags",desc:"Title, tags & SEO",icon:"🏷️",color:"#ef4444",path:"/youtube-tags"},
{cat:"Image",name:"Image Compressor",type:"compressor",desc:"Reduce size with quality",icon:"🗜️",color:"#f59e0b",path:"/image-compressor"},
{cat:"Image",name:"Image Resizer",type:"resizer",desc:"Resize to custom WxH",icon:"📐",color:"#f59e0b",path:"/image-resizer"},
{cat:"Image",name:"Image Converter",type:"converter",desc:"PNG ↔ JPG ↔ WEBP",icon:"🔄",color:"#f59e0b",path:"/image-converter"},
{cat:"Image",name:"Image Rotator",type:"rotator",desc:"Rotate 90° 180°",icon:"🔃",color:"#f59e0b",path:"/image-rotator"},
{cat:"Image",name:"Image Flipper",type:"flipper",desc:"Flip horizontal vertical",icon:"↔️",color:"#f59e0b",path:"/image-flipper"},
{cat:"Image",name:"Image Filters",type:"filters",desc:"Grayscale, sepia, blur",icon:"🎨",color:"#f59e0b",path:"/image-filters"},
{cat:"Image",name:"Meme Generator",type:"meme",desc:"Top & bottom text",icon:"😂",color:"#f59e0b",path:"/meme-generator"},
{cat:"Image",name:"Watermark",type:"watermark",desc:"Add text watermark",icon:"💧",color:"#f59e0b",path:"/watermark"},
{cat:"Image",name:"Background Remover",type:"bgremove",desc:"Remove image background",icon:"✂️",color:"#f59e0b",path:"/background-remover"},
{cat:"Image",name:"Image to Text OCR",type:"ocr",desc:"Extract text from image",icon:"👁️",color:"#f59e0b",path:"/image-to-text"},
{cat:"Image",name:"Collage Maker",type:"collage",desc:"Combine multiple images",icon:"🖼️",color:"#f59e0b",path:"/collage-maker"},
{cat:"Text",name:"Word Counter",type:"wordcount",desc:"Words, chars, reading time",icon:"🔤",color:"#10b981",path:"/word-counter"},
{cat:"Text",name:"Case Changer",type:"case",desc:"UPPER, lower, Title",icon:"🔠",color:"#10b981",path:"/case-converter"},
{cat:"Text",name:"Lorem Generator",type:"lorem",desc:"Generate lorem ipsum",icon:"📝",color:"#10b981",path:"/lorem-ipsum"},
{cat:"Text",name:"JSON Formatter",type:"jsonfmt",desc:"Pretty print & validate",icon:"{}",color:"#10b981",path:"/json-formatter"},
{cat:"Text",name:"Base64 Encoder",type:"b64text",desc:"Encode & decode text",icon:"🔐",color:"#10b981",path:"/base64-encoder"},
{cat:"Text",name:"URL Encoder",type:"urlenc",desc:"Encode & decode URLs",icon:"🔗",color:"#10b981",path:"/url-encoder"},
{cat:"Text",name:"Text Difference",type:"diff",desc:"Compare two texts",icon:"📊",color:"#10b981",path:"/text-difference"},
{cat:"Text",name:"Hashtag Generator",type:"hashtag",desc:"Generate #hashtags",icon:"#️⃣",color:"#10b981",path:"/hashtag-generator"},
{cat:"Text",name:"Text to Speech",type:"tts",desc:"Text to voice",icon:"🗣️",color:"#10b981",path:"/text-to-speech"},
{cat:"Text",name:"Duplicate Remover",type:"dedupe",desc:"Remove duplicate lines",icon:"🧹",color:"#10b981",path:"/duplicate-remover"},
{cat:"Text",name:"Slug Generator",type:"slug",desc:"URL slug generator",icon:"🔤",color:"#10b981",path:"/slug-generator"},
{cat:"Dev",name:"QR Generator",type:"qr",desc:"Create QR code",icon:"◫",color:"#6366f1",path:"/qr-code-generator"},
{cat:"Dev",name:"Password Generator",type:"passgen",desc:"Secure random passwords",icon:"🔑",color:"#6366f1",path:"/password-generator"},
{cat:"Dev",name:"UUID Generator",type:"uuid",desc:"Generate UUIDs",icon:"🆔",color:"#6366f1",path:"/uuid-generator"},
{cat:"Dev",name:"Color Picker",type:"colorpick",desc:"HEX & RGB picker",icon:"🎨",color:"#6366f1",path:"/color-picker"},
{cat:"Dev",name:"Regex Tester",type:"regex",desc:"Test regular expressions",icon:".*",color:"#6366f1",path:"/regex-tester"},
{cat:"Dev",name:"Code Minifier",type:"minify",desc:"Minify HTML CSS JS",icon:"🗜️",color:"#6366f1",path:"/code-minifier"},
{cat:"Dev",name:"JWT Decoder",type:"jwt",desc:"Decode JWT tokens",icon:"🔓",color:"#6366f1",path:"/jwt-decoder"},
{cat:"Dev",name:"HTML Formatter",type:"htmlfmt",desc:"Format & beautify HTML",icon:"</>",color:"#6366f1",path:"/html-formatter"},
{cat:"Dev",name:"CSS Formatter",type:"cssfmt",desc:"Beautify CSS",icon:"💅",color:"#6366f1",path:"/css-formatter"},
{cat:"Dev",name:"JS Formatter",type:"jsfmt",desc:"Beautify JavaScript",icon:"✨",color:"#6366f1",path:"/js-formatter"},
{cat:"Dev",name:"MD5 Generator",type:"md5",desc:"Generate MD5 hash",icon:"🔒",color:"#6366f1",path:"/md5-generator"},
{cat:"Dev",name:"SHA256 Generator",type:"sha256",desc:"Generate SHA256",icon:"🛡️",color:"#6366f1",path:"/sha256-generator"},
{cat:"Dev",name:"IP Finder",type:"ip",desc:"Find my IP",icon:"📡",color:"#6366f1",path:"/ip-finder"},
{cat:"Daily",name:"BMI Calculator",type:"bmi",desc:"Body mass index",icon:"⚖️",color:"#ec4899",path:"/bmi-calculator"},
{cat:"Daily",name:"Age Calculator",type:"age",desc:"Calculate exact age",icon:"🎂",color:"#ec4899",path:"/age-calculator"},
{cat:"Daily",name:"Currency Converter",type:"currency",desc:"USD, PKR, INR, AED",icon:"💱",color:"#ec4899",path:"/currency-converter"},
{cat:"Daily",name:"Percentage Calculator",type:"percent",desc:"Calculate percentages",icon:"%",color:"#ec4899",path:"/percentage-calculator"},
{cat:"Daily",name:"Loan EMI Calculator",type:"emi",desc:"EMI & interest",icon:"🏦",color:"#ec4899",path:"/loan-emi-calculator"},
{cat:"Daily",name:"Discount Calculator",type:"discount",desc:"Discount & savings",icon:"🏷️",color:"#ec4899",path:"/discount-calculator"},
{cat:"Daily",name:"Fuel Cost Calculator",type:"fuel",desc:"Fuel cost per trip",icon:"⛽",color:"#ec4899",path:"/fuel-cost-calculator"},
{cat:"Daily",name:"Unit Converter",type:"unit",desc:"Length, weight, temp",icon:"📏",color:"#ec4899",path:"/unit-converter"},
{cat:"Daily",name:"Tip Calculator",type:"tip",desc:"Tip & bill split",icon:"💰",color:"#ec4899",path:"/tip-calculator"},
{cat:"Daily",name:"Date Calculator",type:"datecalc",desc:"Days between dates",icon:"📅",color:"#ec4899",path:"/date-calculator"},
{cat:"Daily",name:"Time Calculator",type:"timecalc",desc:"Add subtract time",icon:"⏰",color:"#ec4899",path:"/time-calculator"},
{cat:"Daily",name:"Random Number",type:"random",desc:"Random number generator",icon:"🎲",color:"#ec4899"},
{cat:"Daily",name:"Coin Flip",type:"coinflip",desc:"Heads or tails",icon:"🪙",color:"#ec4899"},
{cat:"PDF",name:"PDF Merger",type:"pdfmerge",desc:"Merge multiple PDFs",icon:"📄",color:"#ef4444",path:"/pdf-merger"},
{cat:"PDF",name:"PDF Splitter",type:"pdfsplit",desc:"Split PDF pages",icon:"✂️",color:"#ef4444",path:"/pdf-splitter"},
{cat:"PDF",name:"PDF Compressor",type:"pdfcompress",desc:"Reduce PDF size",icon:"🗜️",color:"#ef4444",path:"/pdf-compressor"},
{cat:"PDF",name:"Image to PDF",type:"img2pdf",desc:"Convert images to PDF",icon:"🖼️",color:"#ef4444",path:"/image-to-pdf"},
{cat:"PDF",name:"PDF to Image",type:"pdf2img",desc:"Convert PDF to images",icon:"📄",color:"#ef4444",path:"/pdf-to-image"},
{cat:"Social",name:"Instagram DP Downloader",type:"instadp",desc:"HD profile pic download",icon:"📸",color:"#e1306c",path:"/instagram-dp-downloader"},
{cat:"Social",name:"Hashtag Analyzer",type:"hashtaganalyze",desc:"Analyze hashtag performance",icon:"📈",color:"#e1306c",path:"/hashtag-analyzer"},
{cat:"Social",name:"YouTube Title Generator",type:"yttitle",desc:"Generate viral titles",icon:"💡",color:"#ef4444",path:"/youtube-title-generator"},
{cat:"Social",name:"Bio Generator",type:"bio",desc:"Instagram bio generator",icon:"✍️",color:"#e1306c",path:"/bio-generator"},
]

function SeoManager(){
  const {pathname}=useLocation()
  useEffect(()=>{
    const tool=TOOLS.find(t=>t.path===pathname)
    const url='https://www.wanalab.org'+(pathname==='/'?'/':pathname)
    document.title=tool?tool.name+' - Free Online Tool | WanaLab':'WanaLab Tools - 61 Free Online Tools'
    const set=(sel,attr,val)=>{let e=document.querySelector(sel);if(!e){e=document.createElement(sel.startsWith('link')?'link':'meta');if(sel.includes('canonical'))e.rel='canonical';if(sel.includes('description'))e.name='description';document.head.appendChild(e)}e.setAttribute(attr,val)}
    set('link[rel="canonical"]','href',url)
    set('meta[name="description"]','content',tool?tool.name+': '+tool.desc+'. Free online, no signup, works on mobile.':'61 free online tools: image, PDF, text, developer and calculator tools. No signup.')
  },[pathname])
  return null
}

function StaticPage({title,content}){
  useEffect(()=>{document.title=title+" - WanaLab.org"},[title])
  return <div style={{maxWidth:800,margin:'0 auto',padding:'32px 20px'}}><h1 style={{fontSize:28}}>{title}</h1><div style={{marginTop:16,background:'#fff',border:'1px solid #f1f5f9',borderRadius:16,padding:20,fontSize:14,lineHeight:1.7,whiteSpace:'pre-wrap'}}>{content}</div><Link to="/" style={{display:'inline-block',marginTop:16,color:'#0284c7'}}>← Back to Home</Link></div>
}

function TopAffiliateBar(){
  const geo=useGeo();const [index,setIndex]=useState(0)
  const deals=[
    {icon:'✈️',label:`${geo.from}→Dubai $149`,link:getAviaLink(geo.from,'DXB'),bg:'#0f172a',color:'#fff'},
    {icon:'🏨',label:`${geo.city} Hotels -20%`,link:getBookingLink(geo.city),bg:'#003580',color:'#fff'},
    {icon:'🛒',label:'Amazon Best Sellers',link:getAmazonLink(),bg:'#fbbf24',color:'#0f172a'},
    {icon:'🔥',label:'AliExpress 70% OFF',link:getAliLink(),bg:'#ff4747',color:'#fff'}]
  useEffect(()=>{const t=setInterval(()=>setIndex(i=>(i+1)%4),4000);return()=>clearInterval(t)},[])
  const c=deals[index]
  return <div style={{background:'#0f172a',color:'#fff',fontSize:12}}><div style={{display:'flex',alignItems:'center',maxWidth:1200,margin:'0 auto'}}><a href={c.link} target="_blank" rel="noopener noreferrer" style={{flex:1,display:'flex',justifyContent:'center',gap:8,padding:8,background:c.bg,color:c.color,textDecoration:'none',fontWeight:700}}><span>{c.icon}</span><span>{c.label}</span></a></div></div>
}

function FloatingAffiliateButton(){
  const geo=useGeo();const [show,setShow]=useState(true);const [i,setI]=useState(0);const [min,setMin]=useState(true)
  const deals=[
    {icon:'✈️',title:`${geo.from}→Dubai $149`,sub:'Cheapest Flight',link:getAviaLink(geo.from,'DXB'),bg:'linear-gradient(135deg,#0f172a,#1e293b)'},
    {icon:'🏨',title:`${geo.city} Hotels`,sub:'-20% Booking.com',link:getBookingLink(geo.city),bg:'linear-gradient(135deg,#003580,#0052cc)'},
    {icon:'🛒',title:'Amazon Deals',sub:'Best Sellers',link:getAmazonLink(),bg:'linear-gradient(135deg,#f59e0b,#fbbf24)'},
    {icon:'🔥',title:'AliExpress Sale',sub:'70% OFF',link:getAliLink(),bg:'linear-gradient(135deg,#ff4747,#ff6b6b)'}]
  useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%4),5000);return()=>clearInterval(t)},[])
  if(!show)return null
  const d=deals[i]
  return <div style={{position:'fixed',bottom:12,right:12,zIndex:50}}>
    {min?<button onClick={()=>setMin(false)} style={{width:56,height:56,borderRadius:999,border:0,background:d.bg,color:'#fff',fontSize:24,cursor:'pointer'}}>{d.icon}</button>
    :<div style={{width:280,borderRadius:16,background:'#fff',boxShadow:'0 12px 40px rgba(0,0,0,.2)',overflow:'hidden',border:'1px solid #f1f5f9'}}>
      <div style={{background:d.bg,padding:'12px 14px',display:'flex',justifyContent:'space-between',color:'#fff'}}>
        <div style={{display:'flex',gap:8}}><span style={{fontSize:18}}>{d.icon}</span><div><div style={{fontSize:13,fontWeight:700}}>{d.title}</div><div style={{fontSize:10,opacity:.8}}>{d.sub} • {geo.city}</div></div></div>
        <div style={{display:'flex',gap:6}}><button onClick={()=>setMin(true)} style={{width:24,height:24,borderRadius:999,border:0,background:'rgba(255,255,255,.2)',color:'#fff'}}>─</button><button onClick={()=>setShow(false)} style={{width:24,height:24,borderRadius:999,border:0,background:'rgba(255,255,255,.2)',color:'#fff'}}>✕</button></div>
      </div>
      <div style={{padding:12}}><a href={d.link} target="_blank" rel="noopener noreferrer" style={{display:'block',padding:10,borderRadius:10,background:'#0f172a',color:'#fff',textAlign:'center',textDecoration:'none',fontWeight:700,fontSize:13}}>Check Deal →</a></div>
    </div>}
  </div>
}

function ToolModal({tool,onClose}){
  const geo=useGeo();const [a,setA]=useState('');const [out,setOut]=useState('')
  const [coin,setCoin]=useState('🪙');const [flips,setFlips]=useState(0);const [heads,setHeads]=useState(0)
  useEffect(()=>{document.title=tool.name+" - WanaLab.org";return()=>{document.title="WanaLab Tools - 61 Free Tools"}},[tool])
  const flip=()=>{const h=Math.random()<.5;setCoin(h?'👑':'🪙');setOut(h?'Heads':'Tails');setFlips(f=>f+1);if(h)setHeads(x=>x+1)}
  const run=()=>{
    const p=a.trim().split(/[-, ]+/).map(Number);const lo=isNaN(p[0])?1:p[0],hi=isNaN(p[1])?100:p[1]
    const min=Math.min(lo,hi),max=Math.max(lo,hi)
    setOut(`🎲 ${Math.floor(Math.random()*(max-min+1))+min}\nRange: ${min} to ${max}`)
  }
  const isCoin=tool.type==='coinflip'
  return <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(15,23,42,.6)',backdropFilter:'blur(8px)',zIndex:100,display:'flex',justifyContent:'center',alignItems:'center',padding:16}}>
    <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:24,padding:24,width:'100%',maxWidth:560,maxHeight:'90vh',overflow:'auto',boxSizing:'border-box'}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
        <div style={{display:'flex',gap:12}}><div style={{width:48,height:48,borderRadius:12,background:tool.color,display:'flex',justifyContent:'center',alignItems:'center',fontSize:22}}>{tool.icon}</div><div><h3 style={{margin:0,fontSize:18}}>{tool.name}</h3><p style={{margin:0,fontSize:13,color:'#64748b'}}>{tool.desc}</p></div></div>
        <button onClick={onClose} style={{width:32,height:32,borderRadius:999,border:'1px solid #e2e8f0',background:'#fff'}}>✕</button>
      </div>
      {isCoin?<>
        <div style={{textAlign:'center',padding:'12px 0'}}><div style={{fontSize:96,lineHeight:1}}>{coin}</div><div style={{fontSize:28,fontWeight:800,marginTop:12}}>{out||'Heads or Tails?'}</div>{flips>0&&<div style={{fontSize:13,color:'#64748b',marginTop:6}}>Flips: {flips} • Heads: {heads} • Tails: {flips-heads}</div>}</div>
        <button onClick={flip} style={{width:'100%',padding:16,background:'#0f172a',color:'#fff',borderRadius:12,border:0,fontWeight:700,fontSize:16}}>🪙 Flip Coin</button>
      </>:<>
        <textarea value={a} onChange={e=>setA(e.target.value)} placeholder="Example: 1-100" style={{width:'100%',minHeight:100,padding:16,borderRadius:12,border:'1px solid #e2e8f0',background:'#f8fafc',boxSizing:'border-box'}}/>
        <button onClick={run} style={{marginTop:16,width:'100%',padding:14,background:'#0f172a',color:'#fff',borderRadius:12,border:0,fontWeight:600}}>Run {tool.name}</button>
        {out&&<div style={{marginTop:16,padding:16,background:'#f8fafc',borderRadius:16,border:'1px solid #e2e8f0',whiteSpace:'pre-wrap',fontSize:14}}>{out}</div>}
      </>}
      <div style={{marginTop:20,paddingTop:16,borderTop:'1px solid #f1f5f9',fontSize:11,color:'#94a3b8',textAlign:'center'}}>📍 Deals for {geo.city} ({geo.from})</div>
    </div>
  </div>
}

function HomePage(){
  const navigate=useNavigate()
  const [cat,setCat]=useState('All');const [q,setQ]=useState('');const [active,setActive]=useState(null)
  const [fav,setFav]=useState(()=>{try{return JSON.parse(localStorage.getItem('fav')||'[]')}catch{return[]}})
  useEffect(()=>{localStorage.setItem('fav',JSON.stringify(fav))},[fav])
  const filtered=[...TOOLS].sort((a,b)=>a.name.localeCompare(b.name)).filter(t=>(cat==='All'||(cat==='Favorites'&&fav.includes(t.name))||t.cat===cat)&&(!q||t.name.toLowerCase().includes(q.toLowerCase())||t.desc.toLowerCase().includes(q.toLowerCase())))
  return <div style={{maxWidth:1200,margin:'0 auto',padding:'28px 14px'}}>
    <div style={{textAlign:'center',maxWidth:700,margin:'0 auto 26px'}}>
      <img src={LOGO} alt="WanaLab" style={{width:72,height:72,borderRadius:999,objectFit:'cover'}}/>
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,flexWrap:'wrap',marginTop:10}}>
        <h1 style={{margin:0,fontSize:44,fontWeight:900,letterSpacing:-1,lineHeight:1}}>Wana<span style={{color:'#0284c7'}}>Lab</span></h1>
        <span style={{background:'#0284c7',color:'#fff',fontSize:12,fontWeight:800,letterSpacing:2,padding:'5px 9px',borderRadius:999}}>TOOLS</span>
      </div>
      <p style={{color:'#64748b',margin:'10px 0 18px',fontSize:15}}>61 free tools. No signup.</p>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="🔍  Search 61 tools..." style={{width:'100%',maxWidth:520,padding:'15px 20px',borderRadius:999,border:'1px solid #e2e8f0',boxSizing:'border-box',fontSize:15,boxShadow:'0 8px 30px rgba(15,23,42,.06)',outline:'none'}}/>
      <div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap',marginTop:16}}>
        {['All','Featured','Image','Text','Dev','Daily','PDF','Social','Favorites'].map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:'7px 14px',borderRadius:999,border:'1px solid #e2e8f0',background:cat===c?'#0f172a':'#fff',color:cat===c?'#fff':'#475569',cursor:'pointer',fontWeight:600}}>{c}</button>)}
      </div>
      <div style={{marginTop:16,fontSize:12,color:'#94a3b8',fontWeight:600}}>Free &nbsp;•&nbsp; No signup &nbsp;•&nbsp; Works on mobile &nbsp;•&nbsp; Private</div>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))',gap:10}}>
      {filtered.map(t=><div key={t.name} onClick={()=>t.path?navigate(t.path):setActive(t)} style={{background:'#fff',border:'1px solid #eef2f7',borderRadius:16,padding:16,cursor:'pointer',boxShadow:'0 2px 10px rgba(15,23,42,.03)'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}><div style={{width:40,height:40,borderRadius:10,background:'#e0f2fe',color:'#0284c7',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{t.icon}</div><button onClick={e=>{e.stopPropagation();setFav(p=>p.includes(t.name)?p.filter(x=>x!==t.name):[...p,t.name])}} style={{background:'transparent',border:0,color:fav.includes(t.name)?'#f59e0b':'#cbd5e1'}}>{fav.includes(t.name)?'★':'☆'}</button></div>
        <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{t.name}</div><div style={{fontSize:11,color:'#64748b',lineHeight:1.4}}>{t.desc}</div>
      </div>)}
    </div>
    {filtered.length===0&&<div style={{textAlign:'center',padding:40,color:'#94a3b8'}}>No tool found. Try another search.</div>}
    {active&&<ToolModal tool={active} onClose={()=>setActive(null)}/>}
  </div>
}

function ToolContent(){
  const {pathname}=useLocation()
  const tool=TOOLS.find(t=>t.path===pathname)
  if(pathname==='/'){
    const h={fontSize:20,fontWeight:800,margin:'28px 0 8px'}
    const p={fontSize:15,lineHeight:1.8,color:'#334155',margin:'0 0 12px'}
    return <section style={{maxWidth:800,margin:'0 auto',padding:'8px 20px 32px'}}>
      <h2 style={h}>Free Online Tools for Everyone</h2>
      <p style={p}>WanaLab is a free online tools website with 61 useful tools in one place. You can compress images, remove backgrounds, convert PDF files, count words, generate passwords, calculate BMI, check the weather and much more, directly from your mobile browser. There is no signup, no installation and no watermark.</p>
      <p style={p}>Most tool websites force you to create an account, wait in a queue or pay before downloading your file. WanaLab was made to be simple and fast, especially for students, freelancers, creators and office workers in Pakistan and around the world, including people on slow internet connections.</p>
      <h2 style={h}>What tools are available?</h2>
      <p style={p}><strong>Image tools:</strong> Image Compressor, Image Resizer, Background Remover, Image to Text OCR, Meme Generator and Collage Maker.</p>
      <p style={p}><strong>PDF tools:</strong> PDF Merger, PDF Splitter, PDF Compressor, Image to PDF and PDF to Image.</p>
      <p style={p}><strong>Text and developer tools:</strong> Word Counter, Case Changer, JSON Formatter, QR Generator, Password Generator and Base64 Encoder.</p>
      <p style={p}><strong>Daily calculators:</strong> BMI Calculator, Age Calculator, Currency Converter, Percentage Calculator, Loan EMI Calculator and Unit Converter.</p>
      <p style={p}><strong>Social media tools:</strong> YouTube Thumbnail Downloader, YouTube Tags Extractor, Instagram DP Downloader, Hashtag Generator and Bio Generator.</p>
      <h2 style={h}>Why people use WanaLab</h2>
      <p style={p}>Everything is free and works on Android, iPhone, tablet and computer. Where possible, your files are processed inside your own browser, so your private photos and documents stay on your device. Bookmark WanaLab and finish small daily tasks in seconds instead of installing heavy software for every job.</p>
      <h2 style={h}>Frequently asked questions</h2>
      <p style={p}><strong>Is WanaLab really free?</strong><br/>Yes. All 61 tools are free to use with no signup and no hidden charges.</p>
      <p style={p}><strong>Do I need to install an app?</strong><br/>No. Open wanalab.org in your browser and use any tool instantly.</p>
      <p style={p}><strong>Is my data private?</strong><br/>Where possible, processing happens in your browser. We do not sell your personal data. Read our Privacy Policy for full details.</p>
      <p style={p}><strong>Who made WanaLab?</strong><br/>WanaLab was founded by Nasir Khan from Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan, to give everyone free and simple online tools.</p>
    </section>
  }
  if(!tool)return null
  const steps={
    Image:['Choose or drag your image into the tool above.','Adjust the settings for '+tool.name+' as you need.','Click the main button and wait a few seconds.','Download the finished image to your phone or computer.'],
    PDF:['Select your PDF file from your device.','Choose the pages or settings you need.','Click the main button to process the file.','Download the result when it is ready.'],
    Text:['Type or paste your text in the box above.','Choose the option you want for '+tool.name+'.','Click the button to get your result instantly.','Copy the result or download it if that option is shown.'],
    Dev:['Enter your input in the box above.','Check the options and adjust them if needed.','Click the button to run '+tool.name+'.','Copy the output and use it in your project.'],
    Daily:['Enter the numbers asked for above.','Double-check the values before calculating.','Click calculate to see the result instantly.','Change any value and calculate again, as many times as you like.'],
    Social:['Enter the username, topic or text asked for above.','Choose the style or option you prefer.','Click the button to generate your result.','Copy it and paste it into your social media app.'],
    Featured:['Enter your link, text or city in the box above.','Choose the option you need.','Click the button and wait for the result.','Download or copy the result for free.']
  }[tool.cat]||['Enter your input above.','Choose your options.','Click the main button.','Copy or download your result.']
  const h={fontSize:20,fontWeight:800,margin:'28px 0 8px'}
  const p={fontSize:15,lineHeight:1.8,color:'#334155',margin:'0 0 12px'}
  return <section style={{maxWidth:800,margin:'0 auto',padding:'8px 20px 32px'}}>
    <h2 style={h}>About {tool.name}</h2>
    <p style={p}>{tool.name} is a free online tool from WanaLab. {tool.desc}. It works directly in your browser on mobile and computer, with no signup, no installation and no watermark. Whether you are a student, freelancer, creator or office worker, you can finish this task in a few seconds instead of installing heavy software.</p>
    <p style={p}>Many similar websites force you to create an account, wait in a queue, or pay before downloading. WanaLab keeps {tool.name} simple and free for everyone, including users on slow internet connections in Pakistan and around the world.</p>
    <h2 style={h}>How to use {tool.name}</h2>
    <ol style={{...p,paddingLeft:22}}>{steps.map(s=><li key={s} style={{marginBottom:6}}>{s}</li>)}</ol>
    <h2 style={h}>Why use WanaLab?</h2>
    <p style={p}>WanaLab offers 61 free tools in one place, including image tools, PDF tools, text tools, developer tools and daily calculators. You do not need to visit a different website for every small task. Bookmark WanaLab and use {tool.name} whenever you need it, at home, at work or while travelling.</p>
    <h2 style={h}>Frequently asked questions</h2>
    <p style={p}><strong>Is {tool.name} free?</strong><br/>Yes, it is completely free to use, with no signup and no hidden charges.</p>
    <p style={p}><strong>Does it work on mobile?</strong><br/>Yes, WanaLab is designed for mobile first. It works on Android, iPhone, tablet and computer browsers.</p>
    <p style={p}><strong>Is my data private?</strong><br/>Where possible, processing happens in your browser. We do not sell your personal data. Read our Privacy Policy for full details.</p>
    <p style={p}><strong>Who made WanaLab?</strong><br/>WanaLab was founded by Nasir Khan from Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan, to give everyone free and simple online tools.</p>
  </section>
}

function Layout(){
  return <div style={{fontFamily:'Inter,system-ui,sans-serif',background:'#fcfcfd',minHeight:'100vh',color:'#0f172a'}}>
    <SeoManager/>
    <TopAffiliateBar/>
    <header style={{position:'sticky',top:0,zIndex:20,background:'rgba(255,255,255,.88)',backdropFilter:'blur(12px)',borderBottom:'1px solid #f1f5f9'}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'10px 16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <Link to="/" style={{display:'flex',gap:10,alignItems:'center',textDecoration:'none',color:'#0f172a'}}><img src={LOGO} alt="WanaLab" style={{width:40,height:40,borderRadius:999,objectFit:'cover'}}/><div style={{fontWeight:800,fontSize:17}}>Wana<span style={{color:'#0284c7'}}>Lab</span> <span style={{fontSize:10,letterSpacing:1.5,color:'#64748b'}}>TOOLS</span></div></Link>
        <div style={{display:'flex',gap:8}}><Link to="/about" style={{padding:'8px 14px',borderRadius:999,border:'1px solid #e2e8f0',background:'#fff',fontSize:13,textDecoration:'none',color:'#0f172a'}}>About</Link><Link to="/contact" style={{padding:'8px 14px',borderRadius:999,background:'#0f172a',color:'#fff',fontSize:13,textDecoration:'none'}}>Contact</Link></div>
      </div>
    </header>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/translator" element={<Translator/>}/><Route path="/translator-urdu-pashto" element={<Translator/>}/>
      <Route path="/youtube-thumbnail-downloader" element={<YoutubeThumbnail/>}/>
      <Route path="/weather" element={<Weather/>}/><Route path="/weather-checker" element={<Weather/>}/>
      <Route path="/youtube-tags" element={<YoutubeTags/>}/><Route path="/youtube-tags-extractor" element={<YoutubeTags/>}/>
      <Route path="/image-compressor" element={<ImageCompressor/>}/><Route path="/image-resizer" element={<ImageResizer/>}/>
      <Route path="/image-converter" element={<ImageConverter/>}/><Route path="/image-to-webp" element={<ImageConverter/>}/>
      <Route path="/image-rotator" element={<ImageRotator/>}/><Route path="/image-flipper" element={<ImageFlipper/>}/>
      <Route path="/image-filters" element={<ImageFilters/>}/><Route path="/meme-generator" element={<MemeGenerator/>}/>
      <Route path="/watermark" element={<Watermark/>}/><Route path="/logo-maker" element={<Watermark/>}/>
      <Route path="/background-remover" element={<BackgroundRemover/>}/><Route path="/image-to-text" element={<OCR/>}/>
      <Route path="/collage-maker" element={<CollageMaker/>}/><Route path="/word-counter" element={<WordCounter/>}/>
      <Route path="/case-converter" element={<CaseChanger/>}/><Route path="/lorem-ipsum" element={<LoremGenerator/>}/>
      <Route path="/json-formatter" element={<JsonFormatter/>}/><Route path="/base64-encoder" element={<Base64Encoder/>}/>
      <Route path="/url-encoder" element={<UrlEncoder/>}/><Route path="/text-difference" element={<TextDifference/>}/>
      <Route path="/hashtag-generator" element={<HashtagGenerator/>}/><Route path="/text-to-speech" element={<TextToSpeech/>}/>
      <Route path="/duplicate-remover" element={<DuplicateRemover/>}/><Route path="/slug-generator" element={<SlugGenerator/>}/>
      <Route path="/qr-code-generator" element={<QRGenerator/>}/><Route path="/password-generator" element={<PasswordGenerator/>}/>
      <Route path="/uuid-generator" element={<UUIDGenerator/>}/><Route path="/color-picker" element={<ColorPicker/>}/>
      <Route path="/regex-tester" element={<RegexTester/>}/><Route path="/code-minifier" element={<CodeMinifier/>}/>
      <Route path="/jwt-decoder" element={<JWTDecoder/>}/><Route path="/html-formatter" element={<HTMLFormatter/>}/>
      <Route path="/css-formatter" element={<CSSFormatter/>}/><Route path="/js-formatter" element={<JSFormatter/>}/>
      <Route path="/md5-generator" element={<MD5Generator/>}/><Route path="/sha256-generator" element={<SHA256Generator/>}/>
      <Route path="/ip-finder" element={<IPFinder/>}/><Route path="/bmi-calculator" element={<BMICalculator/>}/>
      <Route path="/age-calculator" element={<AgeCalculator/>}/><Route path="/currency-converter" element={<CurrencyConverter/>}/>
      <Route path="/percentage-calculator" element={<PercentageCalculator/>}/><Route path="/loan-emi-calculator" element={<EMICalculator/>}/>
      <Route path="/discount-calculator" element={<DiscountCalculator/>}/><Route path="/fuel-cost-calculator" element={<FuelCostCalculator/>}/>
      <Route path="/unit-converter" element={<UnitConverter/>}/><Route path="/tip-calculator" element={<TipCalculator/>}/>
      <Route path="/date-calculator" element={<DateCalculator/>}/><Route path="/time-calculator" element={<TimeCalculator/>}/>
      <Route path="/pdf-merger" element={<PDFMerger/>}/><Route path="/pdf-splitter" element={<PDFSplitter/>}/>
      <Route path="/pdf-compressor" element={<PDFCompressor/>}/><Route path="/image-to-pdf" element={<ImageToPDF/>}/>
      <Route path="/pdf-to-image" element={<PDFToImage/>}/><Route path="/instagram-dp-downloader" element={<InstagramDP/>}/>
      <Route path="/hashtag-analyzer" element={<HashtagAnalyzer/>}/><Route path="/youtube-title-generator" element={<YoutubeTitleGenerator/>}/>
      <Route path="/bio-generator" element={<BioGenerator/>}/>
      <Route path="/about" element={<StaticPage title="About WanaLab" content={"About WanaLab.org\n\nFounder: Nasir Khan from Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan.\n\nMission: 61 free browser-based tools for researchers, freelancers and creators. No upload, private processing where possible.\n\nContact: nasir@wanalab.org"}/>}/>
      <Route path="/privacy" element={<StaticPage title="Privacy Policy" content={"Privacy Policy - WanaLab.org - Founder Nasir Khan, Wana, South Waziristan\n\nMost tools process files in your browser. We do not sell personal data.\n\nGoogle AdSense: We use Google AdSense ads. Google may use cookies to serve ads. Opt out: https://www.google.com/settings/ads\n\nAffiliate links: Amazon, Booking.com, Aviasales and AliExpress links may earn commission at no extra cost to you.\n\nLocal storage: Favorites and approximate city are saved in your browser.\n\nContact: nasir@wanalab.org"}/>}/>
      <Route path="/terms" element={<StaticPage title="Terms of Service" content={"Terms - WanaLab.org\n\n61 tools are free and provided as-is. Calculators are for information only, not professional advice. Do not use tools for illegal content or abuse.\n\nContact: nasir@wanalab.org - Wana, South Waziristan, Pakistan."}/>}/>
      <Route path="/contact" element={<StaticPage title="Contact" content={"Contact WanaLab.org\n\nFounder: Nasir Khan\nLocation: Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan\nEmail: nasir@wanalab.org\nWebsite: https://wanalab.org\n\nTool requests, bug reports and partnerships: email with screenshot and tool name. Response 24-48 hours."}/>}/>
      <Route path="*" element={<StaticPage title="Page Not Found" content={"This page does not exist.\n\nGo back to home and choose a tool."}/>}/>
    </Routes>
    <ToolContent/>
    <FloatingAffiliateButton/>
    <footer style={{textAlign:'center',padding:24,fontSize:12,color:'#94a3b8',borderTop:'1px solid #f1f5f9',marginTop:40,lineHeight:1.8}}>
      <img src={LOGO} alt="WanaLab" style={{width:44,height:44,borderRadius:999,objectFit:'cover'}}/><br/>
      © 2026 WanaLab Tools • {TOOLS.length} tools • Founder Nasir Khan, Wana<br/>
      <div style={{maxWidth:900,margin:'0 auto 12px',lineHeight:2,fontSize:11}}>{TOOLS.filter(t=>t.path).map(t=><span key={t.path}><Link to={t.path} style={{color:'#94a3b8',textDecoration:'none'}}>{t.name}</Link>{' • '}</span>)}</div>
      <Link to="/about" style={{color:'#64748b',textDecoration:'none'}}>About</Link> • <Link to="/privacy" style={{color:'#64748b',textDecoration:'none'}}>Privacy</Link> • <Link to="/terms" style={{color:'#64748b',textDecoration:'none'}}>Terms</Link> • <Link to="/contact" style={{color:'#64748b',textDecoration:'none'}}>Contact</Link> • nasir@wanalab.org
    </footer>
  </div>
}

export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
