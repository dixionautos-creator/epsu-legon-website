import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import React from 'react';
import { renderToString } from 'react-dom/server';

console.log('1. Building client bundle with Vite...');
execSync('npx vite build', { stdio: 'inherit' });

console.log('2. Building SSR bundle...');
execSync('npx vite build --ssr src/App.jsx --outDir dist-ssr', { stdio: 'inherit' });

console.log('3. Rendering App to static HTML markup...');
const App = (await import('./dist-ssr/App.js')).default;
const renderedApp = renderToString(React.createElement(App));

const distDir = path.resolve('dist');
const htmlPath = path.join(distDir, 'index.html');
let clientHtml = fs.readFileSync(htmlPath, 'utf8');

// Insert pre-rendered SSR HTML into <div id="root"></div>
clientHtml = clientHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${renderedApp}</div>`
);
fs.writeFileSync(htmlPath, clientHtml);
console.log('Updated dist/index.html with pre-rendered SSR markup!');

// 4. Create fully self-contained EPSU_Legon_Campus_Church.html
console.log('4. Generating self-contained EPSU_Legon_Campus_Church.html...');
let standalone = clientHtml;

// Inline CSS
standalone = standalone.replace(/<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g, (match, href) => {
  const cssPath = path.join(distDir, href);
  if (fs.existsSync(cssPath)) {
    const cssContent = fs.readFileSync(cssPath, 'utf8');
    return `<style>\n${cssContent}\n</style>`;
  }
  return match;
});

// Inline JS
standalone = standalone.replace(/<script type="module"[^>]+src="([^"]+)"[^>]*><\/script>/g, (match, src) => {
  const jsPath = path.join(distDir, src);
  if (fs.existsSync(jsPath)) {
    let jsContent = fs.readFileSync(jsPath, 'utf8');
    return `<script type="module">\n${jsContent}\n</script>`;
  }
  return match;
});

// Inline images as Base64 data URIs
const imageFiles = fs.readdirSync(path.join(distDir, 'images'));
for (const file of imageFiles) {
  const fullPath = path.join(distDir, 'images', file);
  const ext = path.extname(file).toLowerCase().replace('.', '');
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
  const b64 = fs.readFileSync(fullPath).toString('base64');
  const dataUri = `data:${mime};base64,${b64}`;
  
  const regex = new RegExp(`([\`"'])/?images/${file}([\`"'])`, 'g');
  standalone = standalone.replace(regex, `$1${dataUri}$2`);
}

// Inline the favicon so the standalone file keeps its icon when opened from disk
const faviconPath = path.join(distDir, 'favicon.svg');
if (fs.existsSync(faviconPath)) {
  const favicon = fs.readFileSync(faviconPath, 'utf8');
  standalone = standalone.replace(
    /href="\/favicon\.svg"/g,
    `href="data:image/svg+xml,${encodeURIComponent(favicon)}"`
  );
}

fs.writeFileSync('EPSU_Legon_Campus_Church.html', standalone);
console.log('Created EPSU_Legon_Campus_Church.html (' + (standalone.length / 1024 / 1024).toFixed(2) + ' MB)');
