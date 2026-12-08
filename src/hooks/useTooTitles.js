import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toolTitles } from '../utils/toolTitles';

function onlyEnglish(text) {
  if (!text) return "";
  // Take first part before " - " (English name), remove non-ASCII
  const first = String(text).split(" - ")[0] || "";
  return first.replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, " ").trim();
}

export function useToolTitle() {
  const location = useLocation();
  
  useEffect(() => {
    // Get tool id from URL like /tools/image-to-webp
    const path = location.pathname;
    const toolId = path.split('/tools/')[1] || path.split('/').pop();
    
    if (toolTitles[toolId]) {
      const engTitle = onlyEnglish(toolTitles[toolId].title) || toolId;
      document.title = `${engTitle} - WanaLab.org`;
      
      // Also update meta description - English only, first sentence
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        const rawDesc = String(toolTitles[toolId].desc || "");
        const engDesc = rawDesc.split(".")[0].replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, " ").trim();
        metaDesc.setAttribute('content', engDesc ? engDesc + "." : "Free tool from WanaLab.org");
      }
    } else {
      document.title = "WanaLab.org - Wana Based, Global Built - 61 Tools - Founder Nasir Khan";
    }
  }, [location]);
}
