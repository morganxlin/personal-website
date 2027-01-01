import { defineConfig } from "astro/config";
import { essayNotes } from "./src/footnotes.mjs";

export default defineConfig({
  markdown: { remarkPlugins: [essayNotes] },
});
