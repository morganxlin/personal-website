import { defineConfig } from "astro/config";
import { essayNotes } from "./src/footnotes.mjs";
import { inspirationNotes } from "./src/inspiration-notes.mjs";

export default defineConfig({
  markdown: { remarkPlugins: [essayNotes], rehypePlugins: [inspirationNotes] },
});
