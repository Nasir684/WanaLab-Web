# WanaLab.org

**Wana Based. Global Built.**

61 free browser-based tools built in Wana, South Waziristan, Khyber Pakhtunkhwa, Pakistan.

🌐 Live: https://wanalab.org
👤 Founder: Nasir Khan
📧 Contact: nasir@wanalab.org

## About

WanaLab is a free online tools website for researchers, freelancers, students and creators. Most tools run 100% in your browser. Files are not uploaded to a server where possible, so your data stays private.

No signup. No install. Works on mobile.

## Tools (61)

### Featured
- Universal Translator: 100+ languages, auto-detect, voice
- YouTube Thumbnail Downloader: HD 1080p, all sizes
- Weather Checker: live weather, 7-day forecast
- YouTube Tags Extractor: title, tags and SEO

### Image
- Image Compressor, Image Resizer, Image Converter (PNG / JPG / WEBP)
- Image Rotator, Image Flipper, Image Filters
- Meme Generator, Watermark, Background Remover
- Image to Text OCR: English, Urdu, Arabic, Hindi, Pashto and more
- Collage Maker

### Text
- Word Counter, Case Changer, Lorem Generator
- JSON Formatter, Base64 Encoder, URL Encoder
- Text Difference, Hashtag Generator, Text to Speech
- Duplicate Remover, Slug Generator

### Developer
- QR Generator, Password Generator, UUID Generator
- Color Picker, Regex Tester, Code Minifier
- JWT Decoder, HTML Formatter, CSS Formatter, JS Formatter
- MD5 Generator, SHA256 Generator, IP Finder

### Daily / Calculators
- BMI Calculator, Age Calculator, Currency Converter
- Percentage Calculator, Loan EMI Calculator, Discount Calculator
- Fuel Cost Calculator, Unit Converter, Tip Calculator
- Date Calculator, Time Calculator
- Random Number, Coin Flip

### PDF
- PDF Merger: merge multiple PDFs, reorder pages files
- PDF Splitter: extract pages, example 1-3,5
- PDF Compressor: reduce size, remove metadata
- Image to PDF: JPG / PNG / WEBP to PDF
- PDF to Image: every page to PNG

### Social
- Instagram DP Downloader: public profile picture HD
- Hashtag Analyzer: count, duplicates, score
- YouTube Title Generator: 10 titles per topic
- Bio Generator: Instagram bios under 150 characters

## Tech Stack

- React + Vite
- React Router
- Inline styles, no CSS framework
- Browser APIs: Canvas, FileReader, Web Crypto, Speech Synthesis
- CDN libraries loaded on demand: Tesseract.js (OCR), pdf-lib (PDF), PDF.js (PDF to Image)
- Hosting: Cloudflare Pages
- Domain: wanalab.org

## Project Structure

```text
src/
  App.jsx          # Home, routing, tool list, affiliate bars
  main.jsx         # App entry
  pages/           # One file per tool
    Translator.jsx
    MemeGenerator.jsx
    OCR.jsx
    MD5Generator.jsx
    PDFMerger.jsx
    PDFSplitter.jsx
    PDFCompressor.jsx
    ImageToPDF.jsx
    PDFToImage.jsx
    InstagramDP.jsx
    HashtagAnalyzer.jsx
    YoutubeTitleGenerator.jsx
    BioGenerator.jsx
    ... and more
public/
index.html
package.json
