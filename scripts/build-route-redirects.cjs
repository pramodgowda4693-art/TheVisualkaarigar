const fs = require("node:fs");
const path = require("node:path");

const output = path.resolve("out");
const excluded = new Set(["404.html", "enquiry-form.html"]);
const rules = fs.readdirSync(output, { recursive: true }).map(file => file.split(path.sep).join("/"))
  .filter(file => file.endsWith(".html") && !excluded.has(file))
  .sort()
  .map(file => {
    const canonical = file === "index.html" ? "/" : "/" + file.slice(0, -5);
    return "/" + file + " " + canonical + " 301!";
  });

fs.writeFileSync(path.join(output, "_redirects"), rules.join("\n") + "\n");
console.log(`Prepared permanent redirects for ${rules.length} HTML aliases.`);
