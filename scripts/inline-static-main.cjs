// Next's static export may leave a complete React segment after the footer.
// Resolve just the outer, empty main boundary so the content also works offline
// with scripts disabled. Leave nested boundaries and the form definition alone.
const fs = require("node:fs");
const path = require("node:path");

function inlineMain(html) {
  const placeholder = /<main\b[^>]*><!--\$\?--><template id="B:(\w+)"><\/template><!--\/\$--><\/main>/.exec(html);
  if (!placeholder) return html;
  const id = placeholder[1];
  const startTag = `<div hidden id="S:${id}">`;
  const start = html.indexOf(startTag);
  const call = `$RC("B:${id}","S:${id}")`;
  const finish = html.indexOf(call, start);
  const script = html.lastIndexOf("<script>", finish);
  const end = html.indexOf("</script>", finish);
  if (start < 0 || finish < 0 || script < start || end < finish ||
      !html.slice(0, script).endsWith("</div>") ||
      !html.slice(finish + call.length, end).match(/^;?$/)) return html;
  const segment = html.slice(start + startTag.length, script - "</div>".length);
  // A streamed navbar can register React's helper first. In that case this
  // segment has a standalone call and its script can be removed independently.
  const standalone = script + "<script>".length === finish;
  const lastWithHelper = html.startsWith("<script>$RB=", script) &&
    html.indexOf("$RC(", script) === finish && html.indexOf("$RC(", finish + call.length) < 0;
  if (!segment.includes("<h1") || !(standalone || lastWithHelper) || segment.includes("$RC(")) return html;
  const page = html.slice(0, start) + html.slice(end + "</script>".length);
  const main = placeholder[0].split("<!--")[0] + "<!--$-->" + segment + "<!--/$--></main>";
  return page.replace(placeholder[0], () => main);
}

const root = path.resolve("out");
let count = 0;
for (const file of fs.readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".html") || file === "enquiry-form.html") continue;
  const target = path.join(root, file);
  const html = fs.readFileSync(target, "utf8");
  const result = inlineMain(html);
  if (!/<main\b[^>]*>[\s\S]*?<h1\b[\s\S]*?<\/main>/.test(result)) {
    throw new Error("Expected a statically visible main heading in " + file);
  }
  if (result !== html) {
    fs.writeFileSync(target, result);
    count++;
  }
}
console.log(`Inlined ${count} streamed page bodies for static viewing.`);
