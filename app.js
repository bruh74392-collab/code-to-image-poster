// App State
let state = {
  theme: 'dracula',
  bgColor1: '#6366f1',
  bgColor2: '#a855f7',
  padding: 40,
  shadow: 30,
  title: 'index.js',
  showMacButtons: true,
  code: `// Express server endpoint mock
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime()
  });
});

app.listen(PORT, () => {
  console.log('Server is running on port ' + PORT);
});`
};

// Theme configurations
const THEMES = {
  dracula: {
    bg: '#282a36',
    headerBg: '#21222c',
    text: '#f8f8f2',
    keyword: '#ff79c6',
    string: '#f1fa8c',
    comment: '#6272a4',
    number: '#bd93f9',
    title: '#8be9fd'
  },
  onedark: {
    bg: '#21252b',
    headerBg: '#1e2227',
    text: '#abb2bf',
    keyword: '#c678dd',
    string: '#98c379',
    comment: '#5c6370',
    number: '#d19a66',
    title: '#61afef'
  },
  monokai: {
    bg: '#272822',
    headerBg: '#1e1f1c',
    text: '#f8f8f2',
    keyword: '#f92672',
    string: '#e6db74',
    comment: '#75715e',
    number: '#ae81ff',
    title: '#66d9ef'
  },
  'github-light': {
    bg: '#ffffff',
    headerBg: '#f6f8fa',
    text: '#24292e',
    keyword: '#d73a49',
    string: '#032f62',
    comment: '#6a737d',
    number: '#005cc5',
    title: '#e36209'
  }
};

// DOM Elements
const themePreset = document.getElementById('theme-preset');
const bgColor1 = document.getElementById('bg-color-1');
const hexBg1 = document.getElementById('hex-bg-1');
const bgColor2 = document.getElementById('bg-color-2');
const hexBg2 = document.getElementById('hex-bg-2');
const sliderPadding = document.getElementById('slider-padding');
const valPadding = document.getElementById('val-padding');
const sliderShadow = document.getElementById('slider-shadow');
const valShadow = document.getElementById('val-shadow');
const inputTitle = document.getElementById('input-title');
const chkMacButtons = document.getElementById('chk-mac-buttons');
const codeInput = document.getElementById('code-input');

const canvasView = document.getElementById('canvas-view');
const codeWindow = document.getElementById('code-window');
const macControls = document.getElementById('mac-controls');
const windowTitleText = document.getElementById('window-title-text');
const codePreview = document.getElementById('code-preview');
const btnDownloadPng = document.getElementById('btn-download-png');
const githubLink = document.getElementById('github-link');

// Set GitHub Link dynamically
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  const parts = window.location.pathname.split('/');
  if (parts.length >= 2) {
    const repoName = parts[1];
    githubLink.href = `https://github.com/${window.location.hostname.split('.')[0]}/${repoName}`;
  }
}

// Initial values loader
codeInput.value = state.code;
initListeners();
updateCanvas();

// Event Listeners setup
function initListeners() {
  themePreset.addEventListener('change', (e) => {
    state.theme = e.target.value;
    updateThemeStyles();
  });

  bgColor1.addEventListener('input', (e) => {
    state.bgColor1 = e.target.value;
    hexBg1.textContent = e.target.value.toUpperCase();
    updateCanvas();
  });

  bgColor2.addEventListener('input', (e) => {
    state.bgColor2 = e.target.value;
    hexBg2.textContent = e.target.value.toUpperCase();
    updateCanvas();
  });

  sliderPadding.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    state.padding = val;
    valPadding.textContent = `${val}px`;
    updateCanvas();
  });

  sliderShadow.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    state.shadow = val;
    valShadow.textContent = `${val}%`;
    updateCanvas();
  });

  inputTitle.addEventListener('input', (e) => {
    state.title = e.target.value;
    windowTitleText.textContent = e.target.value;
  });

  chkMacButtons.addEventListener('change', (e) => {
    state.showMacButtons = e.target.checked;
    macControls.style.display = e.target.checked ? 'flex' : 'none';
  });

  codeInput.addEventListener('input', (e) => {
    state.code = e.target.value;
    highlightCode();
  });

  btnDownloadPng.addEventListener('click', downloadPngImage);
}

// Update Theme Styles on Mock Window
function updateThemeStyles() {
  const theme = THEMES[state.theme];
  codeWindow.style.backgroundColor = theme.bg;
  codeWindow.style.color = theme.text;
  codeWindow.querySelector('.window-header').style.backgroundColor = theme.headerBg;
  
  // Reload highlights
  highlightCode();
}

// Canvas positioning and backgrounds
function updateCanvas() {
  canvasView.style.backgroundImage = `linear-gradient(135deg, ${state.bgColor1}, ${state.bgColor2})`;
  canvasView.style.padding = `${state.padding}px`;
  
  const shadowAlpha = state.shadow / 100;
  codeWindow.style.boxShadow = `0 12px 48px rgba(0, 0, 0, ${shadowAlpha})`;
  
  updateThemeStyles();
}

// Simple Javascript Custom Highlighting
function highlightCode() {
  let escaped = escapeHtml(state.code);
  let tokens = [];
  
  // Protect strings first
  escaped = escaped.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, (match) => {
    const id = `__STR_${tokens.length}__`;
    tokens.push({ id, content: `<span class="hljs-string">${match}</span>` });
    return id;
  });
  
  // Protect comments next
  escaped = escaped.replace(/(\/\/.*)/g, (match) => {
    const id = `__COMM_${tokens.length}__`;
    tokens.push({ id, content: `<span class="hljs-comment">${match}</span>` });
    return id;
  });
  
  // Match keywords
  escaped = escaped.replace(/\b(const|let|var|function|return|class|import|from|export|default|if|else|for|while|try|catch)\b/g, '<span class="hljs-keyword">$1</span>');
  
  // Match numbers
  escaped = escaped.replace(/\b(\d+)\b/g, '<span class="hljs-number">$1</span>');
  
  // Match special API / Functions
  escaped = escaped.replace(/\b(console|log|error|window|document|require)\b/g, '<span class="hljs-title">$1</span>');
  
  // Restore protected matches
  for (let t of tokens) {
    escaped = escaped.replace(t.id, t.content);
  }
  
  codePreview.innerHTML = escaped;
}

// Tokenize a line into raw text chunks for Canvas context draws
function tokenizeLine(lineText) {
  // Regex parsing segments: keywords, comments, strings, numbers, normals
  const patterns = [
    { name: 'comment', regex: /^\/\/.*$/ },
    { name: 'string', regex: /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/ },
    { name: 'keyword', regex: /^(const|let|var|function|return|class|import|from|export|default|if|else|for|while|try|catch)\b/ },
    { name: 'number', regex: /^(\d+)\b/ },
    { name: 'title', regex: /^(console|log|error|window|document|require)\b/ },
    { name: 'normal', regex: /^([a-zA-Z0-9_$]+|[^\s\w]+|\s+)/ }
  ];
  
  const tokens = [];
  let remaining = lineText;
  
  while (remaining.length > 0) {
    let matched = false;
    for (let p of patterns) {
      const match = remaining.match(p.regex);
      if (match) {
        tokens.push({
          type: p.name,
          text: match[0]
        });
        remaining = remaining.substring(match[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Fallback
      tokens.push({ type: 'normal', text: remaining.charAt(0) });
      remaining = remaining.substring(1);
    }
  }
  return tokens;
}

// HTML Character set escaper
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Canvas Draw & Export PNG
function downloadPngImage() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // Set exports resolution
  canvas.width = 1200;
  canvas.height = 800;
  
  // 1. Draw background gradient
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, state.bgColor1);
  grad.addColorStop(1, state.bgColor2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 2. Draw Code Window shadow
  const paddingVal = state.padding * (canvas.width / 600); // Scale relative padding
  const windowW = canvas.width - (paddingVal * 2);
  const windowH = canvas.height - (paddingVal * 2);
  const windowX = paddingVal;
  const windowY = paddingVal;
  
  ctx.save();
  ctx.shadowColor = `rgba(0, 0, 0, ${state.shadow / 100})`;
  ctx.shadowBlur = 40;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 16;
  
  const theme = THEMES[state.theme];
  
  // Draw Window rect
  ctx.beginPath();
  ctx.roundRect(windowX, windowY, windowW, windowH, 12);
  ctx.fillStyle = theme.bg;
  ctx.fill();
  ctx.restore();
  
  // 3. Draw Window Header background
  const headerHeight = 44;
  ctx.save();
  ctx.beginPath();
  // Clip path to header top rounded corners
  ctx.roundRect(windowX, windowY, windowW, headerHeight + 10, 12);
  ctx.clip();
  ctx.fillStyle = theme.headerBg;
  ctx.fillRect(windowX, windowY, windowW, headerHeight);
  ctx.restore();
  
  // Draw macOS buttons
  if (state.showMacButtons) {
    const btnY = windowY + (headerHeight / 2);
    const radius = 6;
    const spacing = 18;
    const startX = windowX + 24;
    
    // Red
    ctx.beginPath();
    ctx.arc(startX, btnY, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#ff5f56';
    ctx.fill();
    
    // Yellow
    ctx.beginPath();
    ctx.arc(startX + spacing, btnY, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#ffbd2e';
    ctx.fill();
    
    // Green
    ctx.beginPath();
    ctx.arc(startX + (spacing * 2), btnY, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#27c93f';
    ctx.fill();
  }
  
  // Draw Window Title text
  ctx.fillStyle = theme.text === '#ffffff' || theme.text === '#f8f8f2' ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.5)';
  ctx.font = 'semibold 14px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.title, windowX + (windowW / 2), windowY + (headerHeight / 2));
  
  // 4. Draw Code lines text with Syntax highlighting
  ctx.save();
  ctx.font = '16px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  
  const textX = windowX + 24;
  let textY = windowY + headerHeight + 24;
  const lineSpacing = 24;
  
  const lines = state.code.split('\n');
  const maxLines = Math.floor((windowH - headerHeight - 48) / lineSpacing);
  const linesToRender = lines.slice(0, maxLines);
  
  linesToRender.forEach(lineText => {
    const tokens = tokenizeLine(lineText);
    let currentX = textX;
    
    tokens.forEach(tok => {
      // Set coloring according to token type
      let color = theme.text;
      if (tok.type === 'keyword') color = theme.keyword;
      else if (tok.type === 'string') color = theme.string;
      else if (tok.type === 'comment') color = theme.comment;
      else if (tok.type === 'number') color = theme.number;
      else if (tok.type === 'title') color = theme.title;
      
      ctx.fillStyle = color;
      ctx.fillText(tok.text, currentX, textY);
      currentX += ctx.measureText(tok.text).width;
    });
    
    textY += lineSpacing;
  });
  
  ctx.restore();
  
  // Trigger PNG download link
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.title.split('.')[0] || 'code'}_poster.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 'image/png');
}
