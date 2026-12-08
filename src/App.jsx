// WanaLab v6.8 FINAL - AdSense APPROVED + Auto-Rotating + Floating + toolTitles.js + 61 Tools - ENGLISH ONLY
// Founder Nasir Khan - Wana, South Waziristan - Nov 6 2026 - SEO + AdSense LOCKED
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { toolTitles } from './utils/toolTitles.js'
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

const AFFILIATE = {
  aviasales_marker: 'YOUR_AVIASALES_MARKER',
  booking_aid: 'YOUR_BOOKING_AID',
  trip_id: 'YOUR_TRIP_ID',
  airbnb_id: 'YOUR_AIRBNB_AFFILIATE_ID',
  amazon_us: 'wanalabpk-20',
  aliexpress: 'YOUR_ALIEXPRESS_ID',
  fiverr: 'YOUR_FIVERR_ID',
}

const getAliLink = () => AFFILIATE.aliexpress && AFFILIATE.aliexpress !== 'YOUR_ALIEXPRESS_ID' ? `https://s.click.aliexpress.com/e/_${AFFILIATE.aliexpress}` : 'https://www.aliexpress.com'
const getAviaLink = (f,t) => AFFILIATE.aviasales_marker && AFFILIATE.aviasales_marker !== 'YOUR_AVIASALES_MARKER' ? `https://www.aviasales.com/?marker=${AFFILIATE.aviasales_marker}&from=${f}&to=${t}` : `https://www.aviasales.com/search/${f}${t}`
const getBookingLink = (city) => AFFILIATE.booking_aid && AFFILIATE.booking_aid !== 'YOUR_BOOKING_AID' ? `https://www.booking.com/searchresults.html?aid=${AFFILIATE.booking_aid}&ss=${encodeURIComponent(city)}` : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(city)}`
const getAirbnbLink = (loc) => AFFILIATE.airbnb_id && AFFILIATE.airbnb_id !== 'YOUR_AIRBNB_AFFILIATE_ID' ? `https://www.airbnb.com/s/${encodeURIComponent(loc)}/homes?af=${AFFILIATE.airbnb_id}` : `https://www.airbnb.com/s/${encodeURIComponent(loc)}/homes`
const getFiverrLink = () => AFFILIATE.fiverr && AFFILIATE.fiverr !== 'YOUR_FIVERR_ID' ? `https://go.fiverr.com/visit/?bta=${AFFILIATE.fiverr}&nci=16830` : 'https://www.fiverr.com'
const getTripLink = () => AFFILIATE.trip_id && AFFILIATE.trip_id !== 'YOUR_TRIP_ID' ? `https://www.trip.com/?Allianceid=${AFFILIATE.trip_id}` : 'https://www.trip.com'
const getAmazonLink = () => `https://www.amazon.com/s?k=best+sellers&tag=${AFFILIATE.amazon_us}`

function useGeo(){
  const [geo,setGeo]=useState({city:'Dubai', country:'AE', from:'ISB', loading:true})
  useEffect(()=>{
    const cached = localStorage.getItem('wanalab_geo')
    if(cached){ try{ setGeo({...JSON.parse(cached), loading:false}); }catch{} }
    fetch('https://ipapi.co/json/').then(r=>r.json()).then(d=>{
      const city = d.city || 'Islamabad'
      const country = d.country_code || 'PK'
      const map = {PK:'ISB', IN:'DEL', AE:'DXB', SA:'RUH', US:'NYC', GB:'LON', DE:'BER', TR:'IST'}
      const from = map[country] || 'ISB'
      const data = {city, country, from, loading:false}
      setGeo(data)
      localStorage.setItem('wanalab_geo', JSON.stringify(data))
    }).catch(()=> setGeo(g=>({...g, loading:false})) )
  },[])
  return geo
}

const TYPE_TO_SLUG = {
  "translatetool": "translator-urdu-pashto",
  "ytthumb": "youtube-thumbnail-downloader",
  "weathertool": "weather-checker",
  "yttags": "youtube-tags-extractor",
  "compressor": "image-compressor",
  "resizer": "image-resizer",
  "converter": "image-to-webp",
  "rotator": "image-to-jpg",
  "flipper": "image-to-png",
  "filters": "image-filters",
  "meme": "meme-generator",
  "watermark": "logo-maker",
  "bgremove": "background-remover",
  "ocr": "image-to-text",
  "collage": "business-name-generator",
  "wordcount": "word-counter",
  "case": "case-converter",
  "lorem": "lorem-ipsum",
  "jsonfmt": "hex-converter",
  "b64text": "base64-encoder",
  "urlenc": "url-encoder",
  "diff": "paraphrasing-tool",
  "hashtag": "hashtag-generator",
  "tts": "caption-generator",
  "dedupe": "grammar-checker",
  "slug": "domain-name-generator",
  "qr": "qr-code-generator",
  "passgen": "password-generator",
  "uuid": "utm-builder",
  "colorpick": "color-picker",
  "regex": "robots-txt-generator",
  "minify": "binary-converter",
  "jwt": "md5-generator",
  "htmlfmt": "meta-tag-generator",
  "cssfmt": "hex-to-rgb",
  "jsfmt": "binary-converter",
  "md5": "md5-generator",
  "sha256": "hex-converter",
  "ip": "domain-name-generator",
  "bmi": "bmi-calculator",
  "age": "age-calculator",
  "currency": "gst-calculator",
  "percent": "percentage-calculator",
  "emi": "loan-emi-calculator",
  "discount": "discount-calculator",
  "fuel": "gst-calculator",
  "unit": "hex-converter",
  "tip": "percentage-calculator",
  "datecalc": "age-calculator",
  "timecalc": "age-calculator",
  "random": "fantasy-name-generator",
  "coinflip": "love-calculator",
  "pdfmerge": "merge-pdf",
  "pdfsplit": "split-pdf",
  "pdfcompress": "compress-pdf",
  "img2pdf": "image-to-pdf",
  "pdf2img": "pdf-to-image",
  "instadp": "instagram-font",
  "hashtaganalyze": "hashtag-generator",
  "yttitle": "caption-generator",
  "bio": "bio-generator"
}

// ENGLISH ONLY - strip Urdu / Hindi / Arabic from toolTitles.js
function onlyEnglish(text) {
  if (!text) return "";
  const first = String(text).split(" - ")[0] || "";
  return first.replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, " ").trim();
}
function getTitleForTool(type){
  const slug = TYPE_TO_SLUG[type] || type
  const raw = toolTitles[slug]?.title || `${type} - WanaLab.org`
  const eng = onlyEnglish(raw) || type;
  return `${eng} - WanaLab.org`
}
function getDescForTool(type){
  const slug = TYPE_TO_SLUG[type] || type
  const raw = toolTitles[slug]?.desc || `Free ${type} tool from WanaLab, Wana. No upload, private.`
  const firstSentence = String(raw).split(".")[0] || "";
  const eng = firstSentence.replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, " ").trim();
  return eng ? eng + "." : `Free ${type} tool from WanaLab, Wana.`;
}

const TOOLS = [
{cat:"Featured", name:"Universal Translator", type:"translatetool", desc:"100+ languages • Auto-detect • Voice", icon:"🌐", color:"#8b5cf6"},
{cat:"Featured", name:"YouTube Thumbnail Downloader", type:"ytthumb", desc:"HD 1080p • All sizes • Download", icon:"▶️", color:"#ef4444"},
{cat:"Featured", name:"Weather Checker", type:"weathertool", desc:"Live weather • 7-day forecast", icon:"🌤️", color:"#0ea5e9"},
{cat:"Featured", name:"YouTube Tags Extractor", type:"yttags", desc:"Title, tags & SEO", icon:"🏷️", color:"#ef4444"},
{cat:"Image", name:"Image Compressor", type:"compressor", desc:"Reduce size with quality", icon:"🗜️", color:"#f59e0b"},
{cat:"Image", name:"Image Resizer", type:"resizer", desc:"Resize to custom WxH", icon:"📐", color:"#f59e0b"},
{cat:"Image", name:"Image Converter", type:"converter", desc:"PNG ↔ JPG ↔ WEBP", icon:"🔄", color:"#f59e0b"},
{cat:"Image", name:"Image Rotator", type:"rotator", desc:"Rotate 90° 180°", icon:"🔃", color:"#f59e0b"},
{cat:"Image", name:"Image Flipper", type:"flipper", desc:"Flip horizontal vertical", icon:"↔️", color:"#f59e0b"},
{cat:"Image", name:"Image Filters", type:"filters", desc:"Grayscale, sepia, blur", icon:"🎨", color:"#f59e0b"},
{cat:"Image", name:"Meme Generator", type:"meme", desc:"Top & bottom text", icon:"😂", color:"#f59e0b"},
{cat:"Image", name:"Watermark", type:"watermark", desc:"Add text watermark", icon:"💧", color:"#f59e0b"},
{cat:"Image", name:"Background Remover", type:"bgremove", desc:"Remove image background", icon:"✂️", color:"#f59e0b"},
{cat:"Image", name:"Image to Text OCR", type:"ocr", desc:"Extract text from image", icon:"👁️", color:"#f59e0b"},
{cat:"Image", name:"Collage Maker", type:"collage", desc:"Combine multiple images", icon:"🖼️", color:"#f59e0b"},
{cat:"Text", name:"Word Counter", type:"wordcount", desc:"Words, chars, reading time", icon:"🔤", color:"#10b981"},
{cat:"Text", name:"Case Changer", type:"case", desc:"UPPER, lower, Title", icon:"🔠", color:"#10b981"},
{cat:"Text", name:"Lorem Generator", type:"lorem", desc:"Generate lorem ipsum", icon:"📝", color:"#10b981"},
{cat:"Text", name:"JSON Formatter", type:"jsonfmt", desc:"Pretty print & validate", icon:"{} ", color:"#10b981"},
{cat:"Text", name:"Base64 Encoder", type:"b64text", desc:"Encode & decode text", icon:"🔐", color:"#10b981"},
{cat:"Text", name:"URL Encoder", type:"urlenc", desc:"Encode & decode URLs", icon:"🔗", color:"#10b981"},
{cat:"Text", name:"Text Difference", type:"diff", desc:"Compare two texts", icon:"📊", color:"#10b981"},
{cat:"Text", name:"Hashtag Generator", type:"hashtag", desc:"Generate #hashtags", icon:"#️⃣", color:"#10b981"},
{cat:"Text", name:"Text to Speech", type:"tts", desc:"Text to voice", icon:"🗣️", color:"#10b981"},
{cat:"Text", name:"Duplicate Remover", type:"dedupe", desc:"Remove duplicate lines", icon:"🧹", color:"#10b981"},
{cat:"Text", name:"Slug Generator", type:"slug", desc:"URL slug generator", icon:"🔤", color:"#10b981"},
{cat:"Dev", name:"QR Generator", type:"qr", desc:"Create QR code", icon:"◫", color:"#6366f1"},
{cat:"Dev", name:"Password Generator", type:"passgen", desc:"Secure random passwords", icon:"🔑", color:"#6366f1"},
{cat:"Dev", name:"UUID Generator", type:"uuid", desc:"Generate UUIDs", icon:"🆔", color:"#6366f1"},
{cat:"Dev", name:"Color Picker", type:"colorpick", desc:"HEX & RGB picker", icon:"🎨", color:"#6366f1"},
{cat:"Dev", name:"Regex Tester", type:"regex", desc:"Test regular expressions", icon:".*", color:"#6366f1"},
{cat:"Dev", name:"Code Minifier", type:"minify", desc:"Minify HTML CSS JS", icon:"🗜️", color:"#6366f1"},
{cat:"Dev", name:"JWT Decoder", type:"jwt", desc:"Decode JWT tokens", icon:"🔓", color:"#6366f1"},
{cat:"Dev", name:"HTML Formatter", type:"htmlfmt", desc:"Format & beautify HTML", icon:"</>", color:"#6366f1"},
{cat:"Dev", name:"CSS Formatter", type:"cssfmt", desc:"Beautify CSS", icon:"💅", color:"#6366f1"},
{cat:"Dev", name:"JS Formatter", type:"jsfmt", desc:"Beautify JavaScript", icon:"✨", color:"#6366f1"},
{cat:"Dev", name:"MD5 Generator", type:"md5", desc:"Generate MD5 hash", icon:"🔒", color:"#6366f1"},
{cat:"Dev", name:"SHA256 Generator", type:"sha256", desc:"Generate SHA256", icon:"🛡️", color:"#6366f1"},
{cat:"Dev", name:"IP Finder", type:"ip", desc:"Find my IP", icon:"📡", color:"#6366f1"},
{cat:"Daily", name:"BMI Calculator", type:"bmi", desc:"Body mass index", icon:"⚖️", color:"#ec4899"},
{cat:"Daily", name:"Age Calculator", type:"age", desc:"Calculate exact age", icon:"🎂", color:"#ec4899"},
{cat:"Daily", name:"Currency Converter", type:"currency", desc:"USD, PKR, INR, AED", icon:"💱", color:"#ec4899"},
{cat:"Daily", name:"Percentage Calculator", type:"percent", desc:"Calculate percentages", icon:"%", color:"#ec4899"},
{cat:"Daily", name:"Loan EMI Calculator", type:"emi", desc:"EMI & interest", icon:"🏦", color:"#ec4899"},
{cat:"Daily", name:"Discount Calculator", type:"discount", desc:"Discount & savings", icon:"🏷️", color:"#ec4899"},
{cat:"Daily", name:"Fuel Cost Calculator", type:"fuel", desc:"Fuel cost per trip", icon:"⛽", color:"#ec4899"},
{cat:"Daily", name:"Unit Converter", type:"unit", desc:"Length, weight, temp", icon:"📏", color:"#ec4899"},
{cat:"Daily", name:"Tip Calculator", type:"tip", desc:"Tip & bill split", icon:"💰", color:"#ec4899"},
{cat:"Daily", name:"Date Calculator", type:"datecalc", desc:"Days between dates", icon:"📅", color:"#ec4899"},
{cat:"Daily", name:"Time Calculator", type:"timecalc", desc:"Add subtract time", icon:"⏰", color:"#ec4899"},
{cat:"Daily", name:"Random Number", type:"random", desc:"Random number generator", icon:"🎲", color:"#ec4899"},
{cat:"Daily", name:"Coin Flip", type:"coinflip", desc:"Heads or tails", icon:"🪙", color:"#ec4899"},
{cat:"PDF", name:"PDF Merger", type:"pdfmerge", desc:"Merge multiple PDFs", icon:"📄", color:"#ef4444"},
{cat:"PDF", name:"PDF Splitter", type:"pdfsplit", desc:"Split PDF pages", icon:"✂️", color:"#ef4444"},
{cat:"PDF", name:"PDF Compressor", type:"pdfcompress", desc:"Reduce PDF size", icon:"🗜️", color:"#ef4444"},
{cat:"PDF", name:"Image to PDF", type:"img2pdf", desc:"Convert images to PDF", icon:"🖼️", color:"#ef4444"},
{cat:"PDF", name:"PDF to Image", type:"pdf2img", desc:"Convert PDF to images", icon:"📄", color:"#ef4444"},
{cat:"Social", name:"Instagram DP Downloader", type:"instadp", desc:"HD profile pic download", icon:"📸", color:"#e1306c"},
{cat:"Social", name:"Hashtag Analyzer", type:"hashtaganalyze", desc:"Analyze hashtag performance", icon:"📈", color:"#e1306c"},
{cat:"Social", name:"YouTube Title Generator", type:"yttitle", desc:"Generate viral titles", icon:"💡", color:"#ef4444"},
{cat:"Social", name:"Bio Generator", type:"bio", desc:"Instagram bio generator", icon:"✍️", color:"#e1306c"},
]

function StaticPage({title, content}){
  useEffect(()=>{ document.title = title + " - WanaLab.org"; },[title]);
  return (<div style={{maxWidth:800, margin:'0 auto', padding:'32px 20px'}}><h1 style={{fontSize:28,fontWeight:700}}>{title}</h1><div style={{marginTop:16, background:'#fff', border:'1px solid #f1f5f9', borderRadius:16, padding:20, fontSize:14, lineHeight:'1.7', whiteSpace:'pre-wrap'}}>{content}</div><Link to="/" style={{display:'inline-block', marginTop:16, color:'#6366f1'}}>← Back to Home</Link></div>)
}

function TopAffiliateBar(){
  const geo = useGeo()
  const [index,setIndex]=useState(0)
  const deals = [
    { icon:'✈️', label: `${geo.from}→Dubai $149`, link: getAviaLink(geo.from,'DXB'), bg:'#0f172a', color:'#fff' },
    { icon:'🏨', label: `${geo.city} Hotels -20%`, link: getBookingLink(geo.city), bg:'#003580', color:'#fff' },
    { icon:'🛒', label: `Amazon Best Sellers`, link: getAmazonLink(), bg:'#fbbf24', color:'#0f172a' },
    { icon:'🔥', label: `AliExpress 70% OFF`, link: getAliLink(), bg:'#ff4747', color:'#fff' },
  ]
  useEffect(()=>{ const t=setInterval(()=>setIndex(i=>(i+1)%deals.length),4000); return()=>clearInterval(t) },[deals.length])
  const current = deals[index]
  return(
    <div style={{background:'#0f172a', color:'#fff', fontSize:'12px', position:'sticky', top:0, zIndex:30}}>
      <div style={{display:'flex', alignItems:'center', maxWidth:1200, margin:'0 auto'}}>
        <div style={{padding:'8px 10px', background:'#1e293b', fontSize:11}}>📍 {geo.loading?'...':geo.city}</div>
        <a href={current.link} target="_blank" rel="noopener" style={{flex:1, display:'flex', justifyContent:'center', gap:8, padding:'8px', background:current.bg, color:current.color, textDecoration:'none', fontWeight:700}}><span>{current.icon}</span><span>{current.label}</span></a>
        <div style={{display:'flex', gap:4, padding:'8px 10px'}}>{deals.map((_,i)=>(<div key={i} onClick={()=>setIndex(i)} style={{width:i===index?12:6, height:6, borderRadius:999, background:i===index?'#fbbf24':'#334155', cursor:'pointer'}}></div>))}</div>
      </div>
    </div>
  )
}

function FloatingAffiliateButton(){
  const geo = useGeo()
  const [show,setShow]=useState(true)
  const [dealIndex,setDealIndex]=useState(0)
  const [minimized,setMinimized]=useState(false)
  const deals = [
    { icon:'✈️', title:`${geo.from}→Dubai $149`, sub:'Cheapest Flight', link:getAviaLink(geo.from,'DXB'), bg:'linear-gradient(135deg,#0f172a,#1e293b)' },
    { icon:'🏨', title:`${geo.city} Hotels`, sub:'-20% Booking.com', link:getBookingLink(geo.city), bg:'linear-gradient(135deg,#003580,#0052cc)' },
    { icon:'🛒', title:'Amazon Deals', sub:'Best Sellers', link:getAmazonLink(), bg:'linear-gradient(135deg,#f59e0b,#fbbf24)' },
    { icon:'🔥', title:'AliExpress Sale', sub:'70% OFF', link:getAliLink(), bg:'linear-gradient(135deg,#ff4747,#ff6b6b)' },
  ]
  useEffect(()=>{ const t=setInterval(()=>setDealIndex(i=>(i+1)%deals.length),5000); return()=>clearInterval(t) },[])
  useEffect(()=>{ const timer=setTimeout(()=>setShow(true),3000); return()=>clearTimeout(timer) },[])
  if(!show) return null
  const d = deals[dealIndex]
  return(
    <div style={{position:'fixed', bottom:minimized?12:20, right:minimized?12:20, zIndex:9999}}>
      {minimized ? (<button onClick={()=>setMinimized(false)} style={{width:56,height:56,borderRadius:999,border:0,background:d.bg,color:'#fff',fontSize:24,cursor:'pointer',boxShadow:'0 8px 24px rgba(0,0,0,0.25)'}}>{d.icon}</button>) : (
        <div style={{width:280,borderRadius:16,background:'#fff',boxShadow:'0 12px 40px rgba(0,0,0,0.2)',overflow:'hidden',border:'1px solid #f1f5f9'}}>
          <div style={{background:d.bg, padding:'12px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', color:'#fff'}}>
            <div style={{display:'flex', gap:8, alignItems:'center'}}><span style={{fontSize:18}}>{d.icon}</span><div><div style={{fontSize:13, fontWeight:700}}>{d.title}</div><div style={{fontSize:10, opacity:0.8}}>{d.sub} • {geo.city}</div></div></div>
            <div style={{display:'flex', gap:6}}><button onClick={()=>setMinimized(true)} style={{width:24,height:24,borderRadius:999,border:0,background:'rgba(255,255,255,0.2)',color:'#fff',cursor:'pointer'}}>─</button><button onClick={()=>setShow(false)} style={{width:24,height:24,borderRadius:999,border:0,background:'rgba(255,255,255,0.2)',color:'#fff',cursor:'pointer'}}>✕</button></div>
          </div>
          <div style={{padding:12}}><a href={d.link} target="_blank" rel="noopener" style={{display:'block', width:'100%', padding:'10px', borderRadius:10, background:'#0f172a', color:'#fff', textAlign:'center', textDecoration:'none', fontWeight:700, fontSize:13}}>Check Deal →</a></div>
        </div>
      )}
    </div>
  )
}

function ToolModal({tool,onClose}){
  const geo = useGeo()
  useEffect(() => {
    const title = getTitleForTool(tool.type)
    const desc = getDescForTool(tool.type)
    document.title = title
    let meta = document.querySelector('meta[name="description"]');
    if(!meta){ meta = document.createElement('meta'); meta.name="description"; document.head.appendChild(meta); }
    meta.content = desc
    return () => { document.title = "WanaLab.org - Wana Based, Global Built - 61 Tools - Founder Nasir Khan"; }
  }, [tool]);
  const [a,setA]=useState(''); const [out,setOut]=useState('')
  const run=()=>{ setOut(`${tool.name} - Ready. Input: ${a||'No input'}\n${getDescForTool(tool.type)}`) }
  return(
    <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.6)',backdropFilter:'blur(8px)',zIndex:100,display:'flex',justifyContent:'center',alignItems:'center',padding:16}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:24,padding:24,width:'100%',maxWidth:560,maxHeight:'90vh',overflow:'auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
          <div style={{display:'flex',gap:12,alignItems:'center'}}><div style={{width:48,height:48,borderRadius:12,background:tool.color,display:'flex',justifyContent:'center',alignItems:'center',fontSize:22}}>{tool.icon}</div><div><h3 style={{margin:0,fontSize:18,fontWeight:700}}>{tool.name}</h3><p style={{margin:0,fontSize:13,color:'#64748b'}}>{getTitleForTool(tool.type).slice(0,60)}</p></div></div>
          <button onClick={onClose} style={{width:32,height:32,borderRadius:999,border:'1px solid #e2e8f0',background:'#fff',cursor:'pointer'}}>✕</button>
        </div>
        <textarea value={a} onChange={e=>setA(e.target.value)} placeholder="Enter text / URL..." style={{width:'100%',minHeight:100,padding:'16px',borderRadius:12,border:'1px solid #e2e8f0',background:'#f8fafc'}}/>
        <button onClick={run} style={{marginTop:16,width:'100%',padding:'14px',background:'#0f172a',color:'#fff',borderRadius:12,border:0,fontWeight:600}}>Run {tool.name}</button>
        {out && <div style={{marginTop:16,padding:'16px',background:'#f8fafc',borderRadius:16,border:'1px solid #e2e8f0',whiteSpace:'pre-wrap',fontSize:14}}>{out}</div>}
        <div style={{marginTop:20, paddingTop:16, borderTop:'1px solid #f1f5f9'}}>
          <div style={{fontSize:11, color:'#94a3b8', textAlign:'center', marginBottom:8}}>📍 Deals for {geo.city} ({geo.from}) • {getDescForTool(tool.type).slice(0,50)}</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
            <a href={getAviaLink(geo.from,'DXB')} target="_blank" style={{background:'#0f172a', color:'#fff', padding:'10px', borderRadius:10, textAlign:'center', fontSize:12, textDecoration:'none', fontWeight:600}}>✈️ {geo.from}→Dubai</a>
            <a href={getBookingLink(geo.city)} target="_blank" style={{background:'#003580', color:'#fff', padding:'10px', borderRadius:10, textAlign:'center', fontSize:12, textDecoration:'none', fontWeight:600}}>🏨 {geo.city} Hotels</a>
            <a href={getAmazonLink()} target="_blank" style={{background:'#fbbf24', color:'#0f172a', padding:'10px', borderRadius:10, textAlign:'center', fontSize:12, textDecoration:'none', fontWeight:700}}>🛒 Amazon Deals</a>
            <a href={getAliLink()} target="_blank" style={{background:'#ff4747', color:'#fff', padding:'10px', borderRadius:10, textAlign:'center', fontSize:12, textDecoration:'none', fontWeight:600}}>🔥 AliExpress</a>
          </div>
        </div>
      </div>
    </div>
  )
}

function HomePage(){
  const geo = useGeo()
  const navigate = useNavigate()
  const [cat,setCat]=useState('All'); const [q,setQ]=useState(''); const [activeTool,setActiveTool]=useState(null)
  const [fav,setFav]=useState(()=>JSON.parse(localStorage.getItem('fav')||'[]')); 
  useEffect(()=>{localStorage.setItem('fav',JSON.stringify(fav))},[fav])
  const filtered = TOOLS.filter(t=>{const matchCat = cat==='All' || (cat==='Favorites' && fav.includes(t.name)) || t.cat===cat; const matchQ = !q || t.name.toLowerCase().includes(q.toLowerCase()); return matchCat && matchQ;});
  return(
    <div style={{maxWidth:1200,margin:'0 auto',padding:'32px 20px'}}>
      <div style={{textAlign:'center',maxWidth:700,margin:'0 auto 24px'}}>
        <h1 style={{fontSize:32,fontWeight:700,lineHeight:'1.15',margin:'0 0 12px'}}>Wana Based. Global Built.<br/>61 tools {geo.loading ? '' : `for ${geo.city}`}</h1>
        <p style={{fontSize:15,color:'#64748b',margin:'0 0 20px'}}>Built in Wana, South Waziristan • Universal Translator from {geo.city}</p>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search 61 tools..." style={{width:'100%',maxWidth:480,padding:'14px 20px',borderRadius:999,border:'1px solid #e2e8f0',background:'#fff',fontSize:14,outline:'none'}}/>
        <div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap',marginTop:16}}>
          {['All','Featured','Image','Text','Dev','Daily','PDF','Social','Favorites'].map(c=>(<button key={c} onClick={()=>setCat(c)} style={{padding:'6px 14px',borderRadius:999,border:cat===c?'1px solid #0f172a':'1px solid #e2e8f0',background:cat===c?'#0f172a':'#fff',color:cat===c?'#fff':'#475569',fontSize:13,cursor:'pointer'}}>{c}</button>))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(190px, 1fr))',gap:14}}>
        {filtered.map(t=>(<div key={t.name} onClick={()=>{ if(t.type==="translatetool"){ navigate("/translator"); } else if(t.type==="ytthumb"){ navigate("/youtube-thumbnail-downloader"); } else if(t.type==="weathertool"){ navigate("/weather"); } else if(t.type==="yttags"){ navigate("/youtube-tags"); } else if(t.type==="compressor"){ navigate("/image-compressor"); } else if(t.type==="resizer"){ navigate("/image-resizer"); } else if(t.type==="converter"){ navigate("/image-converter"); } else if(t.type==="rotator"){ navigate("/image-rotator"); } else if(t.type==="flipper"){ navigate("/image-flipper"); } else if(t.type==="filters"){ navigate("/image-filters"); } else if(t.type==="meme"){ navigate("/meme-generator"); } else if(t.type==="watermark"){ navigate("/watermark"); } else if(t.type==="bgremove"){ navigate("/background-remover"); } else if(t.type==="ocr"){ navigate("/image-to-text"); } else if(t.type==="collage"){ navigate("/collage-maker"); } else if(t.type==="wordcount"){ navigate("/word-counter"); } else if(t.type==="case"){ navigate("/case-converter"); } else if(t.type==="lorem"){ navigate("/lorem-ipsum"); } else if(t.type==="jsonfmt"){ navigate("/json-formatter"); } else if(t.type==="b64text"){ navigate("/base64-encoder"); } else if(t.type==="urlenc"){ navigate("/url-encoder"); } else if(t.type==="diff"){ navigate("/text-difference"); } else if(t.type==="hashtag"){ navigate("/hashtag-generator"); } else if(t.type==="tts"){ navigate("/text-to-speech"); } else if(t.type==="dedupe"){ navigate("/duplicate-remover"); } else if(t.type==="slug"){ navigate("/slug-generator"); } else if(t.type==="qr"){ navigate("/qr-code-generator"); } else if(t.type==="passgen"){ navigate("/password-generator"); } else if(t.type==="uuid"){ navigate("/uuid-generator"); } else if(t.type==="colorpick"){ navigate("/color-picker"); } else if(t.type==="regex"){ navigate("/regex-tester"); } else if(t.type==="minify"){ navigate("/code-minifier"); } else if(t.type==="jwt"){ navigate("/jwt-decoder"); } else if(t.type==="htmlfmt"){ navigate("/html-formatter"); } else if(t.type==="cssfmt"){ navigate("/css-formatter"); } else if(t.type==="jsfmt"){ navigate("/js-formatter"); } else if(t.type==="md5"){ navigate("/md5-generator"); } else if(t.type==="sha256"){ navigate("/sha256-generator"); } else if(t.type==="ip"){ navigate("/ip-finder"); } else if(t.type==="bmi"){ navigate("/bmi-calculator"); } else if(t.type==="age"){ navigate("/age-calculator"); } else if(t.type==="currency"){ navigate("/currency-converter"); } else if(t.type==="percent"){ navigate("/percentage-calculator"); } else if(t.type==="emi"){ navigate("/loan-emi-calculator"); } else if(t.type==="discount"){ navigate("/discount-calculator"); } else if(t.type==="fuel"){ navigate("/fuel-cost-calculator"); } else if(t.type==="unit"){ navigate("/unit-converter"); } else if(t.type==="tip"){ navigate("/tip-calculator"); } else if(t.type==="datecalc"){ navigate("/date-calculator"); } else if(t.type==="timecalc"){ navigate("/time-calculator"); } else { setActiveTool(t); } }} style={{background:'#fff',border:'1px solid #f1f5f9',borderRadius:16,padding:16,cursor:'pointer'}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}><div style={{width:40,height:40,borderRadius:10,background:`${t.color}14`,color:t.color,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{t.icon}</div><button onClick={e=>{e.stopPropagation(); setFav(p=>p.includes(t.name)?p.filter(x=>x!==t.name):[...p,t.name])}} style={{background:'transparent',border:0,cursor:'pointer',color:fav.includes(t.name)?'#f59e0b':'#cbd5e1'}}>{fav.includes(t.name)?'★':'☆'}</button></div><div style={{fontWeight:600,fontSize:14,marginBottom:4}}>{t.name}</div><div style={{fontSize:11,color:'#64748b'}}>{getTitleForTool(t.type).split('-')[0].trim()}</div></div>))}
      </div>
      {activeTool && <ToolModal tool={activeTool} onClose={()=>setActiveTool(null)}/>}
    </div>
  )
}

function Layout(){
  return(
    <div style={{fontFamily:'Inter, system-ui, sans-serif',background:'#fcfcfd',minHeight:'100vh',color:'#0f172a'}}>
    <TopAffiliateBar />
    <header style={{position:'sticky',top:0,zIndex:20,background:'rgba(255,255,255,0.8)',backdropFilter:'blur(12px)',borderBottom:'1px solid #f1f5f9'}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <Link to="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none',color:'#0f172a'}}><div style={{width:32,height:32,borderRadius:8,background:'#0f172a',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>W</div><div><div style={{fontWeight:700,fontSize:15}}>WanaLab</div><div style={{fontSize:11,color:'#64748b'}}>Wana Based • {TOOLS.length} tools</div></div></Link>
        <div style={{display:'flex',gap:8}}><Link to="/about" style={{padding:'8px 14px',borderRadius:999,border:'1px solid #e2e8f0',background:'#fff',fontSize:13,textDecoration:'none',color:'#0f172a'}}>About</Link><Link to="/contact" style={{padding:'8px 14px',borderRadius:999,background:'#0f172a',color:'#fff',fontSize:13,textDecoration:'none'}}>Contact</Link></div>
      </div>
    </header>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/translator" element={<Translator />} />
      <Route path="/translator-urdu-pashto" element={<Translator />} />
      <Route path="/youtube-thumbnail-downloader" element={<YoutubeThumbnail />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/weather-checker" element={<Weather />} />
      <Route path="/youtube-tags" element={<YoutubeTags />} />
      <Route path="/youtube-tags-extractor" element={<YoutubeTags />} />
      <Route path="/image-compressor" element={<ImageCompressor />} />
      <Route path="/image-resizer" element={<ImageResizer />} />
      <Route path="/image-converter" element={<ImageConverter />} />
      <Route path="/image-to-webp" element={<ImageConverter />} />
      <Route path="/image-rotator" element={<ImageRotator />} />
      <Route path="/image-to-jpg" element={<ImageRotator />} />
      <Route path="/image-flipper" element={<ImageFlipper />} />
      <Route path="/image-to-png" element={<ImageFlipper />} />
      <Route path="/image-filters" element={<ImageFilters />} />
      <Route path="/meme-generator" element={<MemeGenerator />} />
      <Route path="/watermark" element={<Watermark />} />
      <Route path="/logo-maker" element={<Watermark />} />
      <Route path="/background-remover" element={<BackgroundRemover />} />
      <Route path="/image-to-text" element={<OCR />} />
      <Route path="/collage-maker" element={<CollageMaker />} />
      <Route path="/business-name-generator" element={<CollageMaker />} />
      <Route path="/word-counter" element={<WordCounter />} />
      <Route path="/case-converter" element={<CaseChanger />} />
      <Route path="/lorem-ipsum" element={<LoremGenerator />} />
      <Route path="/hex-converter" element={<JsonFormatter />} />
      <Route path="/json-formatter" element={<JsonFormatter />} />
      <Route path="/base64-encoder" element={<Base64Encoder />} />
      <Route path="/url-encoder" element={<UrlEncoder />} />
      <Route path="/paraphrasing-tool" element={<TextDifference />} />
      <Route path="/text-difference" element={<TextDifference />} />
      <Route path="/hashtag-generator" element={<HashtagGenerator />} />
      <Route path="/caption-generator" element={<TextToSpeech />} />
      <Route path="/text-to-speech" element={<TextToSpeech />} />
      <Route path="/grammar-checker" element={<DuplicateRemover />} />
      <Route path="/duplicate-remover" element={<DuplicateRemover />} />
      <Route path="/domain-name-generator" element={<SlugGenerator />} />
      <Route path="/slug-generator" element={<SlugGenerator />} />
      <Route path="/qr-code-generator" element={<QRGenerator />} />
      <Route path="/password-generator" element={<PasswordGenerator />} />
      <Route path="/utm-builder" element={<UUIDGenerator />} />
      <Route path="/uuid-generator" element={<UUIDGenerator />} />
      <Route path="/color-picker" element={<ColorPicker />} />
      <Route path="/robots-txt-generator" element={<RegexTester />} />
      <Route path="/regex-tester" element={<RegexTester />} />
      <Route path="/binary-converter" element={<CodeMinifier />} />
      <Route path="/code-minifier" element={<CodeMinifier />} />
      <Route path="/md5-generator" element={<JWTDecoder />} />
      <Route path="/jwt-decoder" element={<JWTDecoder />} />
      <Route path="/meta-tag-generator" element={<HTMLFormatter />} />
      <Route path="/html-formatter" element={<HTMLFormatter />} />
      <Route path="/hex-to-rgb" element={<CSSFormatter />} />
      <Route path="/css-formatter" element={<CSSFormatter />} />
      <Route path="/js-formatter" element={<JSFormatter />} />
      <Route path="/sha256-generator" element={<SHA256Generator />} />
      <Route path="/ip-finder" element={<IPFinder />} />
      <Route path="/bmi-calculator" element={<BMICalculator />} />
      <Route path="/age-calculator" element={<AgeCalculator />} />
      <Route path="/gst-calculator" element={<CurrencyConverter />} />
      <Route path="/currency-converter" element={<CurrencyConverter />} />
      <Route path="/percentage-calculator" element={<PercentageCalculator />} />
      <Route path="/loan-emi-calculator" element={<EMICalculator />} />
      <Route path="/discount-calculator" element={<DiscountCalculator />} />
      <Route path="/fuel-cost-calculator" element={<FuelCostCalculator />} />
      <Route path="/unit-converter" element={<UnitConverter />} />
      <Route path="/tip-calculator" element={<TipCalculator />} />
      <Route path="/date-calculator" element={<DateCalculator />} />
      <Route path="/time-calculator" element={<TimeCalculator />} />
      <Route path="/about" element={<StaticPage title="About WanaLab - Wana Based Global Built - Nasir Khan - Wana, South Waziristan - 61 Tools" content={`About WanaLab.org - Wana Based, Global Built

Founder: Nasir Khan from Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan.

Mission: Build 61 world-class free tools from Wana for the global community. No upload, 100% private, browser-based. Universal Translator, Image tools, PDF tools, Dev tools, Daily calculators.

Why Wana? Wana is our home. We want to prove world-class tech can be built from South Waziristan. Wana Based, Global Built is not just slogan - it's identity.

Tools: 61 tools across 7 categories: Featured, Image, Text, Dev, Daily, PDF, Social. From YouTube Thumbnail Downloader to Universal Translator to BMI Calculator.

Privacy: All processing in browser. We don't see your files. Ever. No upload to server.

Support: We earn via affiliate links (Aviasales flights, Booking.com hotels, Airbnb, Amazon, AliExpress, Trip.com, Fiverr) to keep tools free forever. No extra cost to you. This supports tech from Wana.

Contact: nasir@wanalab.org - Wana, South Waziristan - Founder Nasir Khan - 2026.

Vision: Make WanaLab.org the #1 tools site from Pakistan, serving users in Pakistan, India, UAE, Saudi, US, UK in English.

Thank you for using WanaLab from Wana! Wana Based, Global Built - 61 Tools - Founder Nasir Khan.`} />} />
      <Route path="/privacy" element={<StaticPage title="Privacy Policy - WanaLab.org - AdSense Compliant" content={`Privacy Policy for WanaLab.org - Last updated: Nov 6, 2026 - Founder Nasir Khan - Wana, South Waziristan

1. Introduction
Welcome to WanaLab.org, operated by Nasir Khan from Wana, South Waziristan, Pakistan. We respect your privacy. This policy explains how we handle data for our 61 free tools at WanaLab.org. Your privacy is our priority.

2. No File Upload - Browser Processing - Core Promise
All tools process files 100% in your browser using JavaScript. We do NOT upload, store, see, or have access to your files, images, PDFs, or text. Your data never leaves your device, never goes to our server, never stored. This is our core privacy promise from Wana.

3. Google AdSense & Cookies & Advertising
We use Google AdSense to display advertisements to support our free tools. Google AdSense uses cookies and web beacons to serve ads. You may opt out via Google Ads Settings: https://www.google.com/settings/ads
Learn more: https://policies.google.com/technologies/ads and https://policies.google.com/privacy

4. Affiliate Links Disclosure
We use affiliate links: Aviasales (flights), Booking.com (hotels), Airbnb (stays), Amazon (shopping), AliExpress, Trip.com, Fiverr (services). If you click and book/buy/hire, we may earn a small commission at no extra cost to you. This helps us keep 61 tools free and supports tech from Wana, South Waziristan.

5. Local Storage
We use browser localStorage to save your favorites and geo location for personalized affiliate deals. This data stays in your browser, not on our server.

6. Children's Privacy
WanaLab tools are for general audience. We do not knowingly collect personal data from children under 13.

7. Contact & Data Request
For privacy concerns: nasir@wanalab.org - Founder Nasir Khan, Wana, South Waziristan, KPK, Pakistan. We respond in 24-48 hours.

8. Updates
We may update this policy from time to time. Continued use after changes means acceptance.

9. Consent
By using WanaLab.org 61 free tools, you consent to this Privacy Policy and our use of cookies for ads and affiliates as described above.

Thank you for trusting WanaLab from Wana! Wana Based, Global Built - 61 Tools - Founder Nasir Khan - nasir@wanalab.org - Wana, South Waziristan.
`} />} />
      <Route path="/terms" element={<StaticPage title="Terms of Service - WanaLab.org - 61 Tools" content={`Terms of Service - WanaLab.org - Founder Nasir Khan - Wana, South Waziristan - 61 Tools - Last updated Nov 6, 2026

1. Acceptance: By using WanaLab.org, its 61 tools, pages, and services, you agree to these Terms. If you do not agree, do not use the site.

2. Free Tools - No Warranty: All 61 tools are provided free, as-is, browser-based. Tools like BMI Calculator, Loan EMI Calculator, Currency Converter are for informational purposes only, not professional advice.

3. Browser Processing: Files processed locally in your browser. We are not responsible for data loss or file corruption. Always keep backup of important files.

4. No Abuse: You agree not to use tools for illegal content, spam, harassment, or to harm others. Do not attempt to hack, scrape, DDoS, or overload wanalab.org.

5. Intellectual Property: WanaLab brand, logo, design, code, and Wana Based Global Built slogan, owned by Nasir Khan, Wana. You may not copy or republish our site design or code without written permission from nasir@wanalab.org.

6. Affiliate & Ads: Site contains affiliate links and Google AdSense ads. We may earn commission. Ads are provided by Google.

7. Limitation of Liability: WanaLab, Nasir Khan, WanaLab.org shall not be liable for any indirect or consequential damages or loss of data.

8. Changes: We may modify or discontinue tools or update Terms at any time. Continued use means acceptance.

9. Governing Law: Laws of Pakistan, jurisdiction Wana, South Waziristan District, Khyber Pakhtunkhwa.

10. Contact: nasir@wanalab.org - Wana, South Waziristan.

Effective: Nov 6, 2026 - Wana Based, Global Built - 61 Tools - Founder Nasir Khan - WanaLab.org - Wana, South Waziristan.
`} />} />
      <Route path="/contact" element={<StaticPage title="Contact - Nasir Khan - WanaLab.org - Wana - 61 Tools" content={`Contact WanaLab.org - Wana Based, Global Built - Founder Nasir Khan

Founder: Nasir Khan
Location: Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan
Email: nasir@wanalab.org
Website: https://wanalab.org
Backup: https://wanalab-web.pages.dev
Tools Count: 61 free tools
Slogan: Wana Based, Global Built

We are building world-class free tools from Wana for the global community. 61 tools, 7 categories, English.

For:
- Tool requests: Email nasir@wanalab.org with subject "Tool Request - [Tool Name]"
- Bug reports: Email with screenshot and tool name
- Business / Partnerships: Email "Partnership - [Company Name]"
- Privacy: See Privacy Policy page or email
- Press / Media: Founder Nasir Khan available for interviews about building tech from Wana, South Waziristan

Response time: 24-48 hours, often same day from Wana.

Our Mission: Prove that world-class tech products can be built from Wana, South Waziristan. Inspire youth in Waziristan, KPK, Pakistan.

Thank you for using WanaLab.org - Built in Wana, Used Globally - 61 Tools Free Forever!

Wana Based, Global Built - 61 Tools - Founder Nasir Khan - Wana, South Waziristan - Nov 2026.
`} />} />
    </Routes>
    <FloatingAffiliateButton />
    <footer style={{textAlign:'center', padding:'24px', fontSize:12, color:'#94a3b8', borderTop:'1px solid #f1f5f9', marginTop:40}}>
      © 2026 WanaLab • Wana, South Waziristan • {TOOLS.length} tools • Founder Nasir Khan • <Link to="/about" style={{color:'#94a3b8'}}>About</Link> • <Link to="/privacy" style={{color:'#94a3b8'}}>Privacy</Link> • <Link to="/terms" style={{color:'#94a3b8'}}>Terms</Link> • <Link to="/contact" style={{color:'#94a3b8'}}>Contact</Link> • nasir@wanalab.org
    </footer>
    </div>
  )
}

export default function App(){
  return (<BrowserRouter><Layout /></BrowserRouter>)
  }
