import * as cheerio from 'cheerio';

export function parseToHTML(text) {
  if (!text || typeof text !== "string") return "";

  // Load the text with Cheerio to check if it's already HTML
  const $ = cheerio.load(`<div>${text}</div>`);
  
  // Check if the content is already structured HTML
  const hasStructure = $('h1, h2, h3, h4, h5, h6, ul, ol, li').length > 0;
  
  if (hasStructure) {
    // Content is already structured, just clean it up
    return cleanExistingHTML($, text);
  } else {
    // Content is plain text, needs parsing
    return parseUnstructuredText(text);
  }
}

function cleanExistingHTML($, text) {
  // Remove wrapper div and return cleaned HTML
  const content = $('div').first();
  
  // Clean up empty paragraphs
  content.find('p:empty').remove();
  
  // Ensure proper list structure
  content.find('li').each(function() {
    const $li = $(this);
    if (!$li.parent().is('ul, ol')) {
      const $ul = $('<ul>');
      $li.before($ul);
      
      // Collect consecutive li elements
      let $current = $li;
      while ($current.length && $current.is('li')) {
        const $next = $current.next();
        $ul.append($current);
        $current = $next;
      }
    }
  });
  
  return content.html();
}

function parseUnstructuredText(text) {
  const lines = text.split('\n');
  let result = "";
  let inList = false;
  let listType = "ul"; // Track if we're in ul or ol

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();

    if (line === "") {
      if (inList) {
        result += `</${listType}>`;
        inList = false;
      }
      continue;
    }

    // Detect main headings (all caps, specific titles, or ending with colon on separate line)
    if (/^[A-Z][A-Z\s]+$/.test(line) || 
        /^(Project description|Responsibilities|Requirements|Skills|Must have|Nice to have|About|The Role|Who are we|What do we|Key Responsibilities|Qualifications|Experience|Education|Benefits)$/i.test(line)) {
      if (inList) {
        result += `</${listType}>`;
        inList = false;
      }
      result += `<h2>${line}</h2>`;
      continue;
    }

    // Detect subheadings (ending with colon or specific patterns)
    if (/^[A-Z][a-zA-Z\s]+:$/.test(line) || 
        /^(Must have|Nice to have|Component Development|Collaboration|Integration|Code Quality|Performance Optimization|Cross-Team Coordination|Bug Fixing & Troubleshooting|Continuous Learning|Frontend Development|Backend Development)$/i.test(line)) {
      if (inList) {
        result += `</${listType}>`;
        inList = false;
      }
      result += `<h3>${line.replace(/:$/, '')}</h3>`;
      continue;
    }

    // Detect numbered lists
    if (/^\d+[\.\)]\s/.test(line)) {
      if (!inList || listType !== "ol") {
        if (inList) result += `</${listType}>`;
        result += "<ol>";
        inList = true;
        listType = "ol";
      }
      result += `<li>${line.replace(/^\d+[\.\)]\s+/, '')}</li>`;
      continue;
    }

    // Detect bullet points with various markers
    if (/^[•·\-\*]\s/.test(line)) {
      if (!inList || listType !== "ul") {
        if (inList) result += `</${listType}>`;
        result += "<ul>";
        inList = true;
        listType = "ul";
      }
      result += `<li>${line.replace(/^[•·\-\*]\s+/, '')}</li>`;
      continue;
    }

    // Handle lines that seem like list items (after headings)
    if (i > 0 && /^[A-Z]/.test(line) && 
        (/^(Must have|Nice to have|Responsibilities|Skills|Requirements|Qualifications)$/i.test(lines[i-1].trim()) ||
         lines[i-1].trim().endsWith(':') ||
         /^[A-Z][A-Z\s]+$/.test(lines[i-1].trim()))) {
      if (!inList || listType !== "ul") {
        if (inList) result += `</${listType}>`;
        result += "<ul>";
        inList = true;
        listType = "ul";
      }
      result += `<li>${line}</li>`;
      continue;
    }

    // Detect lines that look like continued list items (start with capital, reasonable length)
    if (inList && /^[A-Z]/.test(line) && line.length < 200 && !line.includes('.') && i < lines.length - 1) {
      result += `<li>${line}</li>`;
      continue;
    }

    // Otherwise, treat as paragraph
    if (inList) {
      result += `</${listType}>`;
      inList = false;
    }
    
    // Don't create paragraph for very short lines that might be headings
    if (line.length > 3) {
      result += `<p>${line}</p>`;
    }
  }

  if (inList) {
    result += `</${listType}>`;
  }

  // Use Cheerio to clean up the final result
  const $ = cheerio.load(`<div>${result}</div>`);
  
  // Remove empty elements
  $('p:empty, li:empty, ul:empty, ol:empty').remove();
  
  // Merge consecutive similar elements if needed
  $('p + p').each(function() {
    const $this = $(this);
    const $prev = $this.prev('p');
    if ($prev.text().length < 50 && $this.text().length < 50) {
      $prev.append(` ${$this.text()}`);
      $this.remove();
    }
  });

  return $('div').first().html();
}