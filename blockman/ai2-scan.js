const fs = require("fs");
const path = require("path");
const vm = require("vm");

const htmlFiles = [
  "blockman/index.html",
  "blockman/games.html",
  "blockman/bedwars.html",
  "blockman/bedwars-whitebox.html",
  "blockman/parkour.html",
  "blockman/tnt-tag.html"
];

console.log("--- SCANNING SCRIPT SYNTAX & 404 ASSETS ---");

for (const f of htmlFiles) {
  if (!fs.existsSync(f)) continue;
  const content = fs.readFileSync(f, "utf8");
  
  // 1. Script tag check
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let scriptIdx = 0;
  while ((match = scriptRegex.exec(content)) !== null) {
    scriptIdx++;
    const fullTag = match[0];
    const code = match[1];
    const srcMatch = fullTag.match(/src=["']([^"']+)["']/);
    if (srcMatch && (!code || !code.trim())) {
      const src = srcMatch[1];
      if (!src.startsWith("http") && !src.startsWith("//") && !src.startsWith("data:")) {
        const target = path.join(path.dirname(f), src);
        if (!fs.existsSync(target)) {
          console.log(`[404 Script Src] ${f}: ${src} -> ${target}`);
        }
      }
    } else if (code && code.trim()) {
      try {
        new vm.Script(code, { filename: `${f}-script-${scriptIdx}.js` });
      } catch (err) {
        console.log(`[Syntax Error] ${f} (script #${scriptIdx}): ${err.message}`);
      }
    }
  }

  // 2. Asset references (images, audio, models)
  const assetRegex = /["']([^"'\s>]+\.(?:png|jpg|jpeg|gif|webp|svg|mp3|wav|ogg|glb|gltf|json))["']/gi;
  while ((match = assetRegex.exec(content)) !== null) {
    let rel = match[1];
    if (rel.startsWith("http://") || rel.startsWith("https://") || rel.startsWith("data:") || rel.includes("${") || rel.includes("+")) continue;
    let targetPath = rel.startsWith("/") ? "." + rel : path.join(path.dirname(f), rel);
    if (!fs.existsSync(targetPath)) {
      console.log(`[404 Asset Reference] ${f}: ${rel} -> ${targetPath}`);
    }
  }
}
