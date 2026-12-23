import { readdirSync, readFileSync, existsSync } from "node:fs";

// Search content, including placeholder text, but skip code and Markdown links.
const files = readdirSync("src", { recursive: true })
  .filter((file) => /\.(md|json|astro)$/.test(file))
  .map((file) => "src/" + file);
if (
  existsSync("public/resume.pdf") &&
  readFileSync("public/resume.pdf", "utf8").startsWith(
    "%PDF-1.4\n% sample: true",
  )
)
  files.push("public/resume.pdf");

for (const file of files.sort()) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    const sample = /sample"?\s*:\s*true|example\.com|Your Name/.test(line);
    const placeholder = /\[[a-zA-Z][\w /-]*[.?]?\](?!\()/.test(line);
    if (sample || placeholder)
      console.log(file + ":" + (i + 1) + "  " + line.trim());
  });
}
