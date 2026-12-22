const fs = require("fs");
const path = require("path");
const files = ["blockman/index.html", "blockman/games.html", "blockman/bedwars.html", "blockman/parkour.html", "blockman/tnt-tag.html"];
for (const f of files) {
  const content = fs.readFileSync(f, "utf8");
  const regex = /(?:src|href)="([^"]+)"/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    let rel = match[1];
    if (rel.startsWith("http://") || rel.startsWith("https://") || rel.startsWith("data:") || rel.startsWith("#")) continue;
    let targetPath = rel.startsWith("/") ? "." + rel : path.join(path.dirname(f), rel);
    if (!fs.existsSync(targetPath)) {
      console.log("[Missing Asset] in " + f + ": " + rel + " -> " + targetPath);
    }
  }
}
